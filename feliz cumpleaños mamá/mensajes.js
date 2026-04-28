function mostrarVideo(num) {
    let contenedor = document.getElementById("videoContainer");

    let videos = {
        1: "https://www.youtube.com/embed/VIDEO1",
        2: "https://www.youtube.com/embed/VIDEO2",
        3: "https://www.youtube.com/embed/VIDEO3"
    };

    contenedor.innerHTML = `
        <iframe width="400" height="250"
        src="${videos[num]}"
        frameborder="0" allowfullscreen></iframe>
    `;
}