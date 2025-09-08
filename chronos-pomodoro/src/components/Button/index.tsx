import styles from './styles.module.css';

type ButtonProps = {
  icon: React.ReactNode
  color?: 'play' | 'stop'
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ icon, color = 'play', ...props }: ButtonProps) {
  return (
    <>
      <button className={`${styles.button} ${styles[color]}`} {...props}>{icon}</button>
    </>
  );
}
