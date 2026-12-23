import { injectable } from 'inversify';

import Clients from '@domain/clients/entities/Clients';
import { IClientsCollection } from '@infrastructure/interfaces/collections/IClientsCollection';

@injectable()
class ClientsMapper {
  // 앱 정보만 저장한다. 자격 증명(clientId, clientSecretHash, apiKey)은 ClientsRepository.update가 따로 저장한다
  static toDatabase(
    clients: Clients,
    ownerId: string,
  ): Omit<IClientsCollection, 'clientId' | 'clientSecretHash' | 'apiKey'> {
    return {
      ownerId,
      applicationName: clients.application_name.getValue(),
      redirectUri: clients.redirect_uri.getValue(),
      addressUri: clients.address_uri.getValue(),
      allowedScopes: clients.clientAllowedScopes?.getValue(),
      grantType: clients.grant_type?.getValue() || 'authorization_code',
      managerList: clients.manager_list?.getValue(),
      updatedAt: new Date(),
    };
  }

  static toEntity(doc: IClientsCollection): Clients {
    return Clients.create({
      client_id: doc.clientId,
      has_client_secret: Boolean(doc.clientSecretHash),
      application_name: doc.applicationName,
      redirect_uri: doc.redirectUri,
      address_uri: doc.addressUri,
      clientAllowedScopes: doc.allowedScopes,
      grant_type: doc.grantType,
      api_key: doc.apiKey,
      manager_list: doc.managerList,
      updated_at: doc.updatedAt,
    });
  }
}

export default ClientsMapper;
