import { IconDefinition, faFile, faFileExcel, faFileImage, faFilePdf, faFileWord, faPaperclip } from "@fortawesome/free-solid-svg-icons"
import { FaIcon } from "../../Utils/Icons/FaIcon"
import { ReactNode } from "react"


//-----------------------------------------------------------------
//          pega o ícone correspondente ao arquivo
//------------------------------------------------------------------
export function getFileIcon(file: File, fontSize: string = '1,3rem'):ReactNode {

  let icon      : IconDefinition  = faPaperclip
  let color     : string          = '#adb5bd'

  const spreadsheetExtensions = ['xls', 'xlsx', 'xlsm', 'xlsb', 'ods', 'csv', 'tsv'];
  const textExtensions        = ['doc', 'docx', 'docm', 'odt'];
  const imageExtensions       = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'tif', 'svg'];

  if (file) {

    const extension = getFileExtension(file)

    if (textExtensions.includes(extension)) {
      icon      = faFileWord
      color     = '#3c82bbff'
    }
    else if (extension.includes('pdf')) {
      icon      = faFilePdf
      color     = '#ff7d00'
    }
    else if (spreadsheetExtensions.includes(extension)) {
      icon      = faFileExcel
      color     = '#4b883fff'
    }
    else if (imageExtensions.includes(extension)) {
      icon      = faFileImage
      color     = '#9e75b1ff'
    }
    else {
      icon      = faFile
      color     = '#504840'
    }
  }
 
  return <FaIcon icon={icon} style={{fontSize, color: `${color}`, cursor:'default'}}/>
 
}

//-----------------------------------------------------------------
//            Pega o nome dos arquivos e  concatena
//------------------------------------------------------------------
export function getFileNames(files: File[]): string {

  const names = [] as string[]

  Array.from(files).map(file => {
      names.push(file.name)
    })

  return names.join(', ');
}

//-----------------------------------------------------------------
//            Pega o nome do arquivo
//------------------------------------------------------------------
export function getFileName(file: File): string {
  const lastDotIndex = file.name.lastIndexOf('.');
  return lastDotIndex === -1 
    ? file.name 
    : file.name.substring(0, lastDotIndex);
}

//-----------------------------------------------------------------
//            Pega a extensão do arquivo
//------------------------------------------------------------------
export function getFileExtension(file: File): string {
  const fileName = file.name
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) return ''; // sem extensão
  return fileName.substring(lastDotIndex + 1); // retorna apenas a extensão
}

//-----------------------------------------------------------------
//      VERIFICA SE O TIPO DE ARQUIVO É ACEITO PELO CAMPO
//-----------------------------------------------------------------
export const typeFileCheck = (
  fileExtension : string, 
  accept        : string
  ):boolean => accept.includes(fileExtension.toLowerCase())


export const truncateFileName = (name: string, numChar: number = 15) => {
  const characters = Array.from(name);
  return characters.length > numChar ? `${characters.slice(0, 15).join("")}...` : name;
};