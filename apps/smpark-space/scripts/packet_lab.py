"""공부 노트의 "원리 파고들기"에 쓸 패킷을 실제로 잡는 도구(리눅스, 관리자 권한).

컴퓨터 한 대 안에 네트워크 두 개(client, server)를 만들고, 그 사이를 이 프로그램이 이어 준다.
모든 패킷이 여기를 지나므로 늦추고, 버리고, 바꾸고, 기록할 수 있다.

    from packet_lab import Lab

    with Lab() as lab:
        lab.server('node server.js')  # 203.0.113.10에서 듣는 서버
        # 가는 데 20ms, 오는 데 20ms. hook이 None을 돌려주면 그 패킷은 사라진다
        packets, output = lab.scene('curl -s http://shop.example/', limit=3, delay=0.02,
                                    hook=lambda packet, raw: raw)
        for p in packets:
            print(round(p.at, 1), p.direction, p.flags, p.size, p.data[:20])
"""

import ctypes
import fcntl
import heapq
import os
import select
import struct
import subprocess
import time

CLIENT, SERVER = '192.168.0.10', '203.0.113.10'
TUNSETIFF, TUN_WITHOUT_HEADER = 0x400454CA, 0x1001
HOSTS_DIR = '/etc/netns/client'
TCP = 6

libc = ctypes.CDLL(None, use_errno=True)


def sh(command, check=True):
    subprocess.run(command, shell=True, check=check)


def open_tun(name, address):
    """네트워크 공간을 만들고, 그 안의 모든 패킷이 드나드는 문(tun)을 연다."""
    sh(f'ip netns add {name}')
    here = os.open('/proc/self/ns/net', os.O_RDONLY)
    there = os.open(f'/run/netns/{name}', os.O_RDONLY)
    libc.setns(there, 0)
    try:
        tun = os.open('/dev/net/tun', os.O_RDWR | os.O_NONBLOCK)
        fcntl.ioctl(tun, TUNSETIFF, struct.pack('16sH22x', b'net0', TUN_WITHOUT_HEADER))
    finally:
        libc.setns(here, 0)
    ip = f'ip -n {name}'
    sh(f'{ip} link set lo up; {ip} link set net0 mtu 1500 txqueuelen 2000 up; '
       f'{ip} addr add {address}/32 dev net0; {ip} route add default dev net0')
    return tun


class Packet:
    def __init__(self, raw, at, direction):
        self.raw, self.at, self.direction, self.size = raw, at, direction, len(raw)
        self.dropped = False
        self.flags = ''
        body = raw[(raw[0] & 15) * 4:]
        self.is_tcp = raw[9] == TCP
        self.sport, self.dport = struct.unpack('!HH', body[:4])
        self.data = body[8:]
        if self.is_tcp:
            self.seq, self.ack = struct.unpack('!II', body[4:12])
            self.flags = ''.join(f for i, f in enumerate('FSRPA') if body[13] >> i & 1)
            self.window = struct.unpack('!H', body[14:16])[0]
            header = (body[12] >> 4) * 4
            self.options, self.data = body[20:header], body[header:]


def fix_checksum(raw):
    """TCP 내용을 바꾼 뒤 검사값을 맞춘다. 길목에서 바꿔치기하는 실험에 쓴다."""
    raw = bytearray(raw)
    start = (raw[0] & 15) * 4
    raw[start + 16:start + 18] = b'\0\0'
    data = bytes(raw[12:20]) + struct.pack('!HH', TCP, len(raw) - start) + bytes(raw[start:])
    data += b'\0' * (len(data) % 2)
    total = sum(struct.unpack(f'!{len(data) // 2}H', data))
    while total >> 16:
        total = (total & 0xFFFF) + (total >> 16)
    raw[start + 16:start + 18] = struct.pack('!H', ~total & 0xFFFF)
    return bytes(raw)


class Lab:
    def __enter__(self):
        self.servers = []
        self.client_tun = open_tun('client', CLIENT)
        self.server_tun = open_tun('server', SERVER)
        os.makedirs(HOSTS_DIR, exist_ok=True)
        with open(f'{HOSTS_DIR}/hosts', 'w') as hosts:
            hosts.write(f'{SERVER} shop.example\n')
        return self

    def __exit__(self, *_):
        for server in self.servers:
            server.kill()
        sh('ip netns del client; ip netns del server', check=False)
        sh(f'rm -f {HOSTS_DIR}/hosts; rmdir {HOSTS_DIR}', check=False)

    def server(self, command, ready=0.6):
        self.servers.append(subprocess.Popen(f'exec ip netns exec server {command}', shell=True))
        time.sleep(ready)

    def scene(self, command, limit, delay=0.02, hook=None, linger=0.15):
        """손님 쪽에서 명령을 돌리고, 오간 패킷과 출력을 돌려준다. 시각은 첫 패킷부터 잰 ms다."""
        waiting, packets, ended = [], [], None
        start = time.time()
        client = subprocess.Popen(f'ip netns exec client {command}', shell=True,
                                  stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        while time.time() - start < limit:
            now = time.time()
            while waiting and waiting[0][0] <= now:
                _, _, target, raw = heapq.heappop(waiting)
                os.write(target, raw)
            for source in select.select([self.client_tun, self.server_tun], [], [], 0.001)[0]:
                raw = os.read(source, 2000)
                if raw[0] >> 4 != 4:
                    continue
                now = time.time()
                outgoing = source == self.client_tun
                packet = Packet(raw, (now - start) * 1000, 'out' if outgoing else 'in')
                passed = hook(packet, raw) if hook else raw
                packet.dropped = passed is None
                packets.append(packet)
                if passed is not None:
                    target = self.server_tun if outgoing else self.client_tun
                    heapq.heappush(waiting, (now + delay, len(packets), target, passed))
            if client.poll() is not None:
                ended = ended or time.time()
                if time.time() - ended > linger:
                    break
        client.kill()
        first = packets[0].at if packets else 0
        for packet in packets:
            packet.at -= first
        return packets, client.stdout.read().decode(errors='replace')
