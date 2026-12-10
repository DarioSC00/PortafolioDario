import { Icon } from '@iconify/react'
import type { VerificationDocument } from '../../types/certification'

interface VerificationDocumentsListProps {
  readonly documents: readonly VerificationDocument[]
  readonly verificationPortalUrl: string
}

export default function VerificationDocumentsList({
  documents,
  verificationPortalUrl,
}: VerificationDocumentsListProps) {
  return (
    <div className="modal-section">
      <h4 className="modal-section-title">
        <Icon icon="mdi:shield-check" className="modal-section-icon" />
        Registro Oficial y Códigos de Verificación SENA
      </h4>
      <p className="certification-verification-note">
        Autenticidad verificable en el portal oficial{' '}
        <strong>{verificationPortalUrl.replace(/^https?:\/\//, '')}</strong>{' '}
        ingresando cualquiera de los siguientes códigos:
      </p>
      <div className="certification-docs-grid">
        {documents.map((doc) => (
          <article key={doc.code} className="certification-doc-card">
            <div className="certification-doc-card__header">
              <strong>{doc.label}</strong>
              <span className="modal-tag">{doc.issuedDate}</span>
            </div>
            <div className="certification-doc-card__code">
              <span>Código:</span>
              <code>{doc.code}</code>
            </div>
            {doc.registerNumber && (
              <div className="certification-doc-card__detail">
                Registro N.° {doc.registerNumber}
              </div>
            )}
            <div className="certification-doc-card__signer">
              <span>{doc.signerName}</span>
              <small>{doc.signerRole}</small>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
