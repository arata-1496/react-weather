import { useState } from "react";

const SearchInput = ({ onSearch, onClick }) => {
  const [inputCity, setInputCity] = useState("");

  const handleClick = () => {
    if (inputCity.trim() === "") return; //エラー処理
    onSearch(inputCity.trim());
    onClick(inputCity);
  };

  return (
    <div className="search-box">
      <button onClick={handleClick} className="search-btn">
        <input
          type="text"
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
          placeholder="都市名を入力(例:Tokyo)"
        />
        の天気を調べる
      </button>
    </div>
  );
};

export default SearchInput;

{
  /* <input
        type="text"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
        placeholder="都市名を入力(例:Tokyo)"
      />
      <button onClick={handleClick}>{inputCity}の天気を調べる</button> */
}
