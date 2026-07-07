import PageHeader from '../components/PageHeader'
import Card from '../components/ui/Card'
import { weatherForecast } from '../data/capstoneData'

function Weather() {
  return (
    <>
      <PageHeader eyebrow="Weather App" title="Simple Weather Forecast">
        This practice page uses local data so you can focus on components before adding a real weather API key.
      </PageHeader>

      <div className="project-grid">
        {weatherForecast.map((forecast) => (
          <Card title={forecast.day} key={forecast.day}>
            <p>{forecast.condition}</p>
            <strong className="big-number">{forecast.temp}°C</strong>
          </Card>
        ))}
      </div>
    </>
  )
}

export default Weather
