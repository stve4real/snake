function showAnimal(animalid){
    // Hide all the info divs

    const inos = document.querySelectionALL('.animal-info');
    info.forEach(div => div.style.display = 'none');

    // show the selected animal info
    const selected = document.getElementById(animalId);
    selected.style.display = 'block';
}


 

