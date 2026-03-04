import { useRef, useState } from "react";

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const abortControlleRef = useRef(null);

  const getWeather = async (city) => {
    //--エラー処理--//
    if (!city || city.trim() === "") return;

    if (abortControlleRef.current) {
      abortControlleRef.current.abort();
    }

    const controller = new AbortController();
    abortControlleRef.current = controller;

    setLoading(true);
    setError(null);
    setWeather(null);
    //--エラー処理(ここまで)--//

    try {
      //(try-catch-finally)例外処理、エラー後も処理を実行してくれる
      const res = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=${
          import.meta.env.VITE_WEATHER_API_KEY
        }&q=${city}&days=1`,
        { signal: controller.signal }
      );
      if (!res.ok) {
        throw new Error("都市が見つかりませんでした");
      }
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      if (e.name === "AbortError") return;
      setError(e.message || "データ取得時にエラーが発生しました。");
    } finally {
      setLoading(false);
      abortControlleRef.current = null;
    }
  };
  return { weather, loading, error, getWeather };
};
