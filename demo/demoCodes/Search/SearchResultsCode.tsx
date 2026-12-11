import { ReactNode } from "react";


export  type TSearchResults = {
  description     :   ReactNode,            //(1) 👉🏻 Descreve o resultado através de um ReactNode; (Obrigatório);   
  group?          :   string                //(2) 👉🏻 Define o nome do grupo de filtragem a qual pertence o resultado;
}

//Formatação possível de resultados em um retorno de função pela 
//prop searchConfig.filters.loadFn 
async function searchCountries(term: string): Promise<TSearchResults[]> {
  const rows = await fetchRows<Country>("countries", term);
  return rows.map((item) => ({

    //Aqui estão definidos cada item de um resultado
    // --------------------------------------------------------
    group           : "Países",
    description     : <a href={`#pais-${item.code}`}>{item.name} - {item.continent}</a>,
    // --------------------------------------------------------
  }));
}

async function fetchRows<T>(table: string, term: string): Promise<T[]> {
  const params = new URLSearchParams({ q: term.trim() });
  const response = await fetch(`Minha_url/${table}?${params}`);
  if (!response.ok) throw new Error(`Falha ao buscar dados em ${table}: ${response.status}`);

  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error(`A resposta de ${table} não contém uma lista.`);
  return rows as T[];
}

type Country = { id: string; name: string; code: string; continent: string };
