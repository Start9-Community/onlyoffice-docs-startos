import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '10.0.0:2',
  releaseNotes: {
    en_US:
      'Fixes documents failing to open in Nextcloud with "Download failed".',
    es_ES:
      'Corrige los documentos que no se abrían en Nextcloud con el error «Download failed».',
    de_DE:
      'Behebt, dass sich Dokumente in Nextcloud nicht öffnen ließen und „Download failed“ meldeten.',
    pl_PL:
      'Naprawia dokumenty, które nie otwierały się w Nextcloud z błędem „Download failed”.',
    fr_FR:
      'Corrige les documents qui ne s’ouvraient pas dans Nextcloud avec l’erreur « Download failed ».',
  },
  migrations: {},
})
