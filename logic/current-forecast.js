export default class {
    constructor(element) {
        this.celsius = element.querySelector('h2');
        this.timezone = element.querySelector('h3');
        this.getWeather()
    }

    async getWeather() {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m&timezone=auto&forecast_days=1");
        const text = await response.json();
        this.timezone.textContent = text.timezone;
        this.celsius.textContent = `${text.current.temperature_2m}°`
    }
}