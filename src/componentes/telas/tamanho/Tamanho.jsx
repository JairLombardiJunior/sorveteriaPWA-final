import { useState, useEffect } from 'react';
import TamanhoContext from './TamanhoContext';
import {
    getTamanhosAPI, getTamanhoPorCodigoAPI,
    deleteTamanhoPorCodigoAPI, cadastraTamanhoAPI
} from '../../servicos/TamanhoServico';
import Tabela from './Tabela';
// importação do componente Tabela
import Formulario from './Formulario'
// importação 
import Carregando from '../../comuns/Carregando';

function Tamanho() {

    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [listaObjetos, setListaObjetos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    

    // Modificação do método que recupera os Tamanhos de sorvete para mudar o valor do estado carregando
    const recuperaTamanhos = async () => {
        setCarregando(true);
        setListaObjetos(await getTamanhosAPI());
        setCarregando(false);    
    }

    const remover = async codigo => {
        if (window.confirm('Deseja remover este objeto?')) {
            let retornoAPI = await deleteTamanhoPorCodigoAPI(codigo);
            setAlerta({ status: retornoAPI.status, message: retornoAPI.message })
            recuperaTamanhos();
        }
    }
    ///

    // novos estados e métodos
    const [editar, setEditar] = useState(false);
	
    const [exibirForm, setExibirForm] = useState(false);
	
    const [objeto, setObjeto] = useState({
        codigo: "", nome: "", descricao: "", sigla: ""
    })    

    const novoObjeto = () => {
        setEditar(false);
        setAlerta({ status: "", message: "" });
        setObjeto({
            codigo: 0,
            nome: ""
        });
		setExibirForm(true);
    }

    const editarObjeto = async codigo => {
        setObjeto(await getTamanhoPorCodigoAPI(codigo))
        setEditar(true);
        setAlerta({ status: "", message: "" });
		setExibirForm(true);
    }

    const acaoCadastrar = async e => {
        e.preventDefault();
        const metodo = editar ? "PUT" : "POST";
        try {
            let retornoAPI = await cadastraTamanhoAPI(objeto, metodo);
            setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
            setObjeto(retornoAPI.objeto);
            if (!editar) {
                setEditar(true);
            }
        } catch (err) {
            console.error(err.message);
        }
        recuperaTamanhos();
    }

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setObjeto({ ...objeto, [name]: value });
    }

    ///
    useEffect(() => {
        recuperaTamanhos();
    }, []);

    return (
        <TamanhoContext.Provider value={
            {
                alerta, setAlerta,
                listaObjetos, alerta, remover, objeto, editarObjeto,
                acaoCadastrar, handleChange, novoObjeto, exibirForm, setExibirForm
            }
        }>
            <Carregando carregando={carregando}>
                <Tabela />
            </Carregando>
            <Formulario />
        </TamanhoContext.Provider>
    );
}

export default Tamanho;