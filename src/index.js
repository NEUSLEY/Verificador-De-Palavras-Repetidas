


export function contarPalavras (texto){
    const paragrafos =extraiParagrafos(texto)
    const contagem =paragrafos.flatMap((paragrafo) =>{
        if (!paragrafo) return[];
        return verificaPalavrasDuplas(paragrafo)
    })
    return contagem;

}

function extraiParagrafos(texto){ 
    return texto.toLowerCase().split('\n');

}

function caractaresEspeciais (palavra){
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,'')

}

function verificaPalavrasDuplas(texto){
    const listaPalavras = texto.split (' ');
    const resultado = {};
  //  objeto[propriedade] = valor
    listaPalavras.forEach(palavra => {
        if (palavra.length >= 3 ) {
        const palavraSemCaracteresEspeciais = caractaresEspeciais(palavra)
        resultado[palavraSemCaracteresEspeciais]= (resultado[palavraSemCaracteresEspeciais] || 0) +1
    }
});
return resultado;
}  

