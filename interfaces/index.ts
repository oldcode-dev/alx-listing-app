export interface CardProps {
  // define properties for a listing card
  id: string;
  title: string;
  image: string;
  price?: string;
  location?: string;
  // add more as needed
}

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}