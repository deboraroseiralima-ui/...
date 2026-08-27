// Renderização do gráfico via JavaScript (usando a biblioteca Chart.js)
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('graficoDaltonismo').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Homens Globalmente', 'Mulheres Globalmente'],
            datasets: [{
                label: 'Porcentagem da População Afetada (%)',
                data: [8.0, 0.5],
                backgroundColor: ['#005A9C', '#D9381E'],
                borderColor: ['#000000', '#000000'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#1A1A1A', font: { size: 14, weight: 'bold' } }
                }
            },
            scales: {
                y: {
                    ticks: { color: '#1A1A1A' },
                    beginAtZero: true
                },
                x: {
                    ticks: { color: '#1A1A1A' }
                }
            }
        }
    });
});