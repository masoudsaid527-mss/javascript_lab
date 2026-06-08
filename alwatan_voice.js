window.addEventListener('DOMContentLoaded', () => {
    const resultContainer = document.getElementById('resultContainer');

    function showMessage(text, type = 'info') {
        resultContainer.innerHTML = `
            <div class="message ${type}">${text}</div>
        `;
    }

    function renderCountry(country) {
        const name = country.name?.common || 'N/A';
        const capital = country.capital?.[0] || 'N/A';
        const region = country.region || 'N/A';
        const population = country.population?.toLocaleString() || 'N/A';
        const currency = Object.values(country.currencies || {})[0]?.name || 'N/A';
        const language = Object.values(country.languages || {}).join(', ') || 'N/A';
        const flag = country.flags?.png || '';

        resultContainer.innerHTML = `
            <div class="result-row">
                <div>
                    <strong>Country</strong>
                    <span>${name}</span>
                </div>
                <div>
                    <strong>Capital</strong>
                    <span>${capital}</span>
                </div>
            </div>
            <div class="result-row">
                <div>
                    <strong>Region</strong>
                    <span>${region}</span>
                </div>
                <div>
                    <strong>Population</strong>
                    <span>${population}</span>
                </div>
            </div>
            <div class="result-row">
                <div>
                    <strong>Currency</strong>
                    <span>${currency}</span>
                </div>
                <div>
                    <strong>Languages</strong>
                    <span>${language}</span>
                </div>
            </div>
            <div class="result-row">
                <div style="grid-column: span 2; text-align:center;">
                    <img src="${flag}" alt="Flag of ${name}" class="flag-image">
                </div>
            </div>
        `;
    }

    function fetchTanzania() {
        showMessage('Loading Tanzania facts...', 'info');
        fetch('https://restcountries.com/v3.1/name/tanzania?fullText=true')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to load Tanzania facts.');
                }
                return response.json();
            })
            .then(data => {
                const country = data[0];
                renderCountry(country);
            })
            .catch(error => {
                showMessage(error.message || 'Unable to load Tanzania facts.', 'error');
            });
    }

    fetchTanzania();
});