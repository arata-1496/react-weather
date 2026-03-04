import WeatherList from "./WeatherList";

const WeatherResult = ({ weather }) => {
  if (!weather) return null;
  return (
    <div className="result-card">
      <h2>{weather.location.name}</h2>
      <div className="weather-raw">
        <img
          className="today-icon"
          src={weather.current.condition.icon}
          alt=""
        />
        <div>
          <p>気温:{weather.current.temp_c}℃</p>
          <p>天気：{weather.current.condition.text}</p>
          <p>湿度：{weather.current.humidity}%</p>
        </div>
      </div>
      <WeatherList weather={weather} />
    </div>
  );
};

export default WeatherResult;
