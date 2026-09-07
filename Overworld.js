class Overworld{
    constructor(config){
        this.element = config.element;
        this.canvas = this.element.querySelector(".game-canvas");
        this.ctx = this.canvas.getContext("2d");

    }

    init() {
        console.log("iniciando");
        const image = new Image();
        image.onload = () => {
             console.log("foi");
         this.ctx.drawImage(image, 0, 0)
        };
        image.onerror = (err) => {
        console.error("Erro crítico ao carregar a imagem. Caminho incorreto?", err);
    };
        image.src = "./imagens/backmapa.png";
    }
}