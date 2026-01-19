const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

let carros = [];
let proximoId = 1;

function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    });
}

function cadastrarCarro() {
    console.log('Cadastrar Carro');

    perguntar('Marca: ', (marca) => {
        perguntar('Placa: ', (placa) => {
            perguntar('Ano: ', (anoStr) => {
                perguntar('Modelo: ', (modelo) => {
                    marca = marca.trim();
                    placa = placa.trim().toUpperCase();
                    const ano = Number(anoStr);
                    modelo = modelo.trim();

                    if (!modelo || !marca || !placa || Number.isNaN(ano)) {
                        console.log("Dados errados, vacilão");
                        return menu();
                    }

                    for (let i = 0; i < carros.length; i++) {
                        if (carros[i].placa === placa) {
                            console.log("Placa já existe, vacilão");
                            return menu();
                        }
                    }

                    const carro = {
                        id: proximoId,
                        marca: marca,
                        placa: placa,
                        ano: ano,
                        modelo: modelo,
                    };

                    carros.push(carro);

                    proximoId++;

                    console.log("Carro cadastrado com sucesso");
                    menu();
                });
            });
        });
    });
}

function listarCarro() {
    console.log('Listar Carro');

    if (carros.length === 0) {
        console.log("Nenhum Carro Cadastrado");
        return menu();
    }

    for (let i = 0; i < carros.length; i++) {
        const c = carros[i];
        console.log(
            "ID: ", c.id,
            "Modelo: ", c.modelo,
            "Placa: ", c.placa,
            "Ano: ", c.ano,
            "Marca: ", c.marca,
        )
    }

    menu();
}

function acharIndicePorId(id) {
    for (let i = 0; i < carros.length; i++) {
        if (carros[i].id === id) {
            return i;
        }
        return -1;
    }
}

function deletarCarro() {
    perguntar("Digitar o ID: ", (idStr) => {
        const id = Number(idStr);

        if (Number.isNaN(id)) {
            console.log("Você não sabe o que é número, seu otário");
            return menu();
        }

        const posicao = acharIndicePorId(id)

        if (posicao === -1) {
            console.log("Carro não encontrado, Vacilão");
            return menu();
        }

        carros.splice(posicao, 1);
        console.log("Carro deletado com sucesso");
        menu();
    })
}

function editarCarro() {
    perguntar("Digitar o ID: ", (idStr) => {
        const id = Number(idStr);

        if (Number.isNaN(id)) {
            console.log("Você não sabe o que é número, seu otário");
            return menu();
        }

        const posicao = acharIndicePorId(id)

        if (posicao === -1) {
            console.log("Carro não encontrado, Vacilão");
            return menu();
        }

        console.log("Deixe vazio para manter o valor padrão");

        const carro = carros[posicao];

        perguntar(`Novo modelo (${carro.modelo})`, (novoModelo) => {
            perguntar(`Novo ano (${carro.ano})`, (novoAnoStr) => {
                perguntar(`Novo placa (${carro.placa})`, (novaPlaca) => {
                    perguntar(`Novo marca (${carro.marca})`, (novaMarca) => {
                        novoModelo = novoModelo.trim();
                        if (novoModelo) {
                            carro.modelo = novoModelo;
                        }

                        novaMarca = novaMarca.trim();
                        if (novaMarca) {
                            carro.marca = novaMarca;
                        }

                        novaPlaca = novaPlaca.trim().toUpperCase();
                        if (novaPlaca) {
                            for(let i = 0; i < carros.length; i++) {
                                if (carros[i].placa === placa) {
                                    console.log("Placa já existe, vacilão");
                                    return menu ();
                                }
                            }

                            carro.placa = novaPlaca;
                        }

                        novoAnoStr = novoAnoStr.trim();

                        if (novoAnoStr) {
                            const novoAno = Number(novoAnoStr);

                            if(Number.isNaN(novoAno)) {
                                console.log("ERRO: Ano Inválido");
                                return menu();
                            }

                            carro.ano = novoAno;
                        }

                        console.log("Carro editado com sucesso");

                        menu();

                    })
                })
            })
        })
    });
}

function mostrarMenu() {
    console.log("\n ============== ");
    console.log("CRUD - LOCADORA DE CARROS");
    console.log("1) Cadastrar Carros");
    console.log("2) Listar Carros");
    console.log("3) Editar um Carro");
    console.log("4) Deletar um Carro");
    console.log("0) Sair");
    console.log("=========================");
}

function menu() {
    mostrarMenu();

    perguntar('Escolha uma opção: ', (opcao) => {
        opcao = opcao.trim();

        switch (opcao) {
            case '1':
                cadastrarCarro();
                break;
            case '2':
                listarCarro();
                break;
            case '3':
                editarCarro();
                break;
            case '4':
                deletarCarro();
                break;
            case '0':
                console.log('Saindo ..');
                rl.close();
                break;
            default:
                menu();
                break;
        }
    })
}

menu();