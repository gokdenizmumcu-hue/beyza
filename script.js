// Mektup zarfı açma ve kart çıkarma animasyonu
document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.getElementById('envelope');
    const card = document.getElementById('card');
    const instruction = document.getElementById('instruction');
    
    let state = 'closed'; // closed, opened, cardOut
    
    envelope.addEventListener('click', function() {
        if (state === 'closed') {
            // İlk tıklama: Zarfı aç, kart zarfın içinde
            envelope.classList.add('opened');
            state = 'opened';
            instruction.textContent = '';
        } else if (state === 'opened') {
            // İkinci tıklama: Kart zarfın içinden yukarı çık
            envelope.classList.add('card-out');
            state = 'cardOut';
            instruction.textContent = '';
        } else if (state === 'cardOut') {
            // Üçüncü tıklama: Kart geri zarfın içine gir, zarf kapanır
            envelope.classList.remove('card-out');
            setTimeout(() => {
                envelope.classList.remove('opened');
                state = 'closed';
                instruction.textContent = 'Sana bir mektup var';
            }, 400);
        }
    });
    
    console.log('Mektup sistemi hazır! Zarfı tıklayarak açabilirsiniz.');
});
