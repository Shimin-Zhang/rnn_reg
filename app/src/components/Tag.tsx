import type { ReactNode } from 'react';

// Learning technique tags
type TagVariant =
  | 'curiosity'
  | 'narrative'
  | 'goals'
  | 'self-reg'
  | 'scaffolding'
  | 'cognitive'
  | 'active'
  | 'feedback'
  | 'multimodal';

interface TagProps {
  variant: TagVariant;
  children?: ReactNode;
  className?: string;
}

const labels: Record<TagVariant, string> = {
  curiosity: 'Curiosity',
  narrative: 'Narrative Learning',
  goals: 'Setting Goals',
  'self-reg': 'Self-Regulation',
  scaffolding: 'Scaffolding',
  cognitive: 'Cognitive Load',
  active: 'Active Learning',
  feedback: 'Feedback',
  multimodal: 'Multimodal Learning',
};

export function Tag({ variant, children, className = '' }: TagProps) {
  return (
    <span className={`tag tag-${variant} ${className}`}>
      {children || labels[variant]}
    </span>
  );
}

// Container for multiple tags
interface TechniqueTagsProps {
  techniques: TagVariant[];
  className?: string;
}

export function TechniqueTags({ techniques, className = '' }: TechniqueTagsProps) {
  return (
    <div className={`technique-tag ${className}`}>
      {techniques.map((t) => (
        <Tag key={t} variant={t} />
      ))}
    </div>
  );
}
