import { UseFormRegister } from 'react-hook-form';
import { Card } from '@/components/ui/Card';
import { RegistrationFormData } from '@/schemas/registrationSchema';

interface Props {
  register: UseFormRegister<RegistrationFormData>;
}

export function GodparentsSection({ register }: Props) {
  return (
    <Card title="Informations sur le parrain et la marraine">
      <div className="form-grid">
        <input placeholder="Prénom du parrain" {...register('godparentInfo.godfatherFirstName')} />
        <input placeholder="Nom du parrain" {...register('godparentInfo.godfatherLastName')} />

        <label className="check-row md:col-span-2">
          <input type="checkbox" {...register('godparentInfo.godfatherCertificateProvided')} />
          Copie de l'extrait de baptême + confirmation (parrain) fournie
        </label>

        <input placeholder="Prénom de la marraine" {...register('godparentInfo.godmotherFirstName')} />
        <input placeholder="Nom de la marraine" {...register('godparentInfo.godmotherLastName')} />

        <label className="check-row md:col-span-2">
          <input type="checkbox" {...register('godparentInfo.godmotherCertificateProvided')} />
          Copie de l'extrait de baptême + confirmation (marraine) fournie
        </label>
      </div>
    </Card>
  );
}
