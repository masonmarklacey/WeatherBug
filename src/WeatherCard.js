//not doing any styling or C/F as that wasn't where the error was from
export default function WeatherCard({ temp, icon }) {
  return (
    <div>
      <img src={icon} alt={"weather image"} />
      <h1>{temp} F</h1>
    </div>
  );
}
