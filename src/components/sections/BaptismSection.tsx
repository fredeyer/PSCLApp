import { UseFormRegister } from 'react-hook-form';
import { Card } from '@/components/ui/Card';
import { RegistrationFormData } from '@/schemas/registrationSchema';

interface Props {
  register: UseFormRegister<RegistrationFormData>;
}

export function BaptismSection({ register }: Props) {
  return (
    <Card title="Informations sur le baptême">
      <div className="form-grid">
        <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
          Date de baptême
          <input type="date" {...register('baptismInfo.baptismDate')} />
        </label>

        <label className="check-row self-end">
          <input type="checkbox" {...register('baptismInfo.baptismCertificateProvided')} />
          Copie du certificat de baptême fournie
        </label>

        <input placeholder="Nom de la paroisse" {...register('baptismInfo.baptismParishName')} />
        <input placeholder="Adresse de la paroisse" {...register('baptismInfo.baptismParishAddress')} />
        <input placeholder="Courriel de la paroisse" {...register('baptismInfo.baptismParishEmail')} />
        <input placeholder="Signature" {...register('signature')} />

        <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
          Date de signature
          <input type="date" {...register('signatureDate')} />
        </label>
      </div>
    </Card>
  );
}
