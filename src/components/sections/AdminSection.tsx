import { UseFormRegister } from 'react-hook-form';
import { Card } from '@/components/ui/Card';
import { paymentMethodOptions } from '@/constants';
import { RegistrationFormData } from '@/schemas/registrationSchema';

interface Props {
  register: UseFormRegister<RegistrationFormData>;
}

export function AdminSection({ register }: Props) {
  return (
    <Card title="Réservé à l'administration">
      <div className="form-grid-wide">
        <input type="number" step="0.01" placeholder="Frais d'inscription" {...register('paymentInfo.registrationFee')} />
        <input type="number" step="0.01" placeholder="Frais de formation" {...register('paymentInfo.trainingFee')} />

        <select {...register('paymentInfo.paymentMethod')}>
          {paymentMethodOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <input placeholder="Numéro de chèque" {...register('paymentInfo.chequeNumber')} />
        <input type="date" {...register('paymentInfo.paidAt')} />
        <input type="date" {...register('adminScheduleInfo.baptismDate')} />

        <input placeholder="Heure du baptême" {...register('adminScheduleInfo.baptismTime')} />
        <input placeholder="Célébrant" {...register('adminScheduleInfo.celebrant')} />
        <input type="date" {...register('adminScheduleInfo.trainingDate')} />

        <input placeholder="Heure de la formation" {...register('adminScheduleInfo.trainingTime')} />
        <input type="date" {...register('adminScheduleInfo.presentationDate')} />
        <input placeholder="Heure de la présentation" {...register('adminScheduleInfo.presentationTime')} />
      </div>
    </Card>
  );
}
