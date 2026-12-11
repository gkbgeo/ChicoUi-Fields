
export type TOption = {
    value                   : string;       //(1) 👉🏻 Valor do opção; (Obrigatório);   
    description             : string;       //(2) 👉🏻 Texto que descreve a opção para o usuário; (Obrigatório);
    group?                  : string;       //(3) 👉🏻 Permite criar um nível de agrupamento de opções;
    bySearch?               : string;       //(4) 👉🏻 Texto adicional usado na busca local, além de `description`.
}

//Formatação mais básica possível de opções
const BASIC_OPTIONS = [ 
    { value: "1", description: "Esportes e Aventura" },
    { value: "2", description: "Leitura e Estudos"},
    { value: "3", description: "Cinema e Séries"},
    { value: "4", description: "Jogos Eletrônicos"},
    { value: "5", description: "Culinária e Gastronomia"},
    { value: "6", description: "Música e Dança"},
    { value: "7", description: "Viagens e Turismo"},
    { value: "8", description: "Artesanato e Manuais"}
] as TOption[]