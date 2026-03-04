const WeatherList = ({ weather }) => {
  const hour = weather.forecast.forecastday[0].hour;

  return (
    <div className="weather-list">
      <p style={{ textAlign: "left", marginBottom: "5px" }}>1日予報</p>
      <div className="hour-list">
        {hour.map((h, index) => {
          return (
            <div className="hour-box">
              <p>{index}:00</p>
              <img src={h.condition.icon} />
              <p>{h.temp_c}℃</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherList;
