import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="eyebrow">ОШИБКА 404</p>
      <h1>Такой страницы нет</h1>
      <p>Кажется, эта страница затерялась в кулинарной книге.</p>
      <Link className="back-link" to="/">Вернуться на главную</Link>
    </section>
  )
}