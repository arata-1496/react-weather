import { useWeather } from "./hooks/useWeather";
import SearchInput from "./compornents/SearchInput";
import WeatherResult from "./compornents/WeatherResult";
import Loading from "./compornents/Loading";
import "./App.css";
import { useState } from "react";

function App() {
  const { weather, loading, error, getWeather } = useWeather();
  const [bgImage, setBgImage] = useState("");

  const handleWeather = async (city) => {
    const weather = await getWeather(city);
    const WEATHER_TEXT = weather.current.condition.text;
    const IMAGE_COUNT = 1;
    const url = await fetch(
      `https://api.unsplash.com/search/photos?query=${WEATHER_TEXT}&per_page=${IMAGE_COUNT}&client_id=${
        import.meta.env.VITE_UNSPLUSH_API_KEY
      }`
    );
    const data = await url.json();
    const image = data.results[0].urls.full;
    setBgImage(image);
  };

  return (
    <div className="container" style={{ backgroundImage: `url(${bgImage})` }}>
      <h1>お天気アプリ</h1>
      <SearchInput onSearch={getWeather} onClick={handleWeather} />
      {loading && <Loading />}
      {error && <p className="error">{error}</p>}
      <WeatherResult weather={weather} />
    </div>
  );
}

export default App;
