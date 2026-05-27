import { UseFormRegister } from 'react-hook-form';
import { Card } from '@/components/ui/Card';
import { catechesisHistoryOptions } from '@/constants';
import { RegistrationFormData } from '@/schemas/registrationSchema';

interface Props {
  register: UseFormRegister<RegistrationFormData>;
}

export function CatechesisSection({ register }: Props) {
  return (
    <Card title="Historique des années de catéchèse">
      <div className="form-grid">
        <select {...register('catechesisHistory')}>
          {catechesisHistoryOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <input placeholder="Autre précision" {...register('catechesisHistoryOther')} />
      </div>
    </Card>
  );
}
