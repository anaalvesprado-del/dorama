const catalogoDoramas = [
    {
        título:"Sorriso Real",
        genero:"Romance",
        ano:2023
        capa:"https://br.web.img3.acsta.net/c_310_420/img/1d/b0/1db0ed27f9a347e35ee7a0be9aeece2e.jpg"
    },
    {
        título:"Pousando no amor",
        genero:"Romance",
        ano:2019,
        capa:"https://www.constancezahn.com/wp-content/uploads/2022/04/foto-capa-serie-dorama-pousando-no-amor.jpg"

        título:"Nosso Destino",
        genero:"Romance",
        ano:2023,
        capa:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQFtSOewd5fI0d0c0NtDu3uc7iuAvqb2kZQQ&s"
    },
    {
        título:"Vincenzo",
        genero:"ação",
        ano:2021,
        capa:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxonFvEIRfySyDDUFYwbvl3stQgA57lhaVmg&s"
    }
]


//Peguei o elemento do Front End
const container = document.getElementById('container-doramas');

function rederizarDoramas(){
    let htmlContent = "";

    catalogoDoramas.forEach(dorama => {
        // Criando a estrutura de cada card acessando as propriedades do objeto
        htmlContent += `
            <div class="card-dorama">
                <img src="${dorama.capa}" alt="${dorama.titulo}" style="width:100%; border-radius:4px;">
                <h3>${dorama.titulo}</h3>
                <p>Ano: ${dorama.ano}</p>
                <span class="tag-genero">${dorama.genero}</span>
            </div>
        `;
    });

    container.innerHTML = htmlContent;
}

rederizarDoramas()