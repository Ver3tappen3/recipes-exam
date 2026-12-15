interface LoaderProps {
  label?: string
}

export default function Loader({ label = 'Загружаем рецепты...' }: LoaderProps) {
  return <div className="status-message" role="status">{label}</div>
}