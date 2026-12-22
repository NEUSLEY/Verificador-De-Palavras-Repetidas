import fs from 'fs';
import path from 'path';
import trataErros from './erros/funcoesErros.js';
import { contarPalavras } from './index.js';
import { montaSaidaArquivo } from './helpers.js'; 
import { Command } from 'commander';
import { text } from 'stream/consumers';
import chalk from 'chalk';

const program = new Command();
program
    .version('0.0.1')
    .option('-t,--texto <strig>', 'caminho do texto a ser pocessado')
    .option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultados')
    .action((options)=> {
        const{texto, destino} = options;

        if (!texto || !destino){
            console.error(chalk.red('erro: favor inserir caminho de origem e destino'))
            program.help();
            return;
        }

        const caminhoTexto = path.resolve(texto);
        const caminhaDestino = path.resolve(destino);

        try{
            processaArquivo(caminhoTexto, caminhaDestino);
            console.log(chalk.green ("texto processado com sucesso"));
            

        }catch(erro){
            console.log("Ocorreu um erro no processamento")
        }
    })
    program.parse();

const caminhoArquivo = process.argv;
const link =caminhoArquivo[2];
const endereco =caminhoArquivo[3];

function processaArquivo(texto,destino){
    
    fs.readFile(texto , 'utf-8',(error,texto)=>{
        try {
            if (error) throw error
            const resultado = contarPalavras(texto);
            criaESalvaArquivo(resultado,destino);
        }catch (error){
            trataErros(error);
            
        }
    })
}




async function criaESalvaArquivo (listaPalavras, endereco) {
    const arquivoNovo =`${endereco}/resultado.txt`;
    const textoPalavras = montaSaidaArquivo(listaPalavras);
    try{
        await fs.promises.writeFile(arquivoNovo,textoPalavras)
        console.log('arq criado');
        
    }catch(erro) {
        throw erro;

    }
}