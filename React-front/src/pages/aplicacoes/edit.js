import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Modal, Button, Alert } from 'react-bootstrap';
import { OrbitProgress } from "react-loading-indicators";
import NavigationBar from '../../components/navigationbar';
import { Label, Input, Select, Submit } from "./style";
import { Client } from '../../api/client';
import { getPermissions } from '../../service/PermissionService';
import { getDataUser } from '../../service/UserService';

export default function EditAplicacoes() {
    const location = useLocation();
    const aplicacao = location.state?.item;

    const [tipo, setTipo] = useState(aplicacao.tipo || '');
    const [valor, setValor] = useState(aplicacao.valor || '');
    const [numeroConta, setNumeroConta] = useState(aplicacao.conta?.numero_conta || '');
    const [status, setStatus] = useState(aplicacao.status || 'ativa');
    const [contaEncontrada, setContaEncontrada] = useState(aplicacao.conta || null);
    const [erro, setErro] = useState('');
    const [load, setLoad] = useState(true);
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const permissions = getPermissions();
    const dataUser = getDataUser();

    const tiposAplicacao = [
        { value: 'poupanca', label: 'Poupança' },
        { value: 'titulos_governo', label: 'Títulos do Governo' },
        { value: 'acoes', label: 'Ações' }
    ];

    const statusAplicacao = [
        { value: 'ativa', label: 'Ativa' },
        { value: 'resgatada', label: 'Resgatada' }
    ];

    // Função para buscar conta pelo número
    async function buscarContaPorNumero() {
        if (!numeroConta) {
            setContaEncontrada(null);
            setErro('');
            return;
        }

        try {
            setErro('');
            const response = await Client.get(`contas?numero_conta=${numeroConta}`);
            if (response.data.data && response.data.data.length > 0) {
                const conta = response.data.data[0];
                setContaEncontrada(conta);
                setErro('');
            } else {
                setContaEncontrada(null);
                setErro('Conta corrente não encontrada');
            }
        } catch (error) {
            setContaEncontrada(null);
            setErro('Erro ao buscar conta corrente');
        }
    }

    function updateAplicacoes() {
        if (!contaEncontrada) {
            setErro('Por favor, digite um número de conta válido');
            return;
        }

       // Só opções válidas para edição
        const statusAplicacao = [
            { value: 'ativa', label: 'Ativa' },
            { value: 'resgatada', label: 'Resgatada' }
        ];


        Client.put(`aplicacoes/${aplicacao.id}`, statusAplicacao)
            .then(() => setShow(true))
            .catch(console.error);
    }

    const handleClose = () => { setShow(false); navigate('/aplicacoes'); }

    function verifyPermission() {
        if(!dataUser) navigate('/login');
        else if(permissions.editAplicacoes === 0) navigate(-1);
    }

    useEffect(() => {
        verifyPermission();
        setTimeout(() => setLoad(false), 500);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (numeroConta && numeroConta.length >= 4) {
                buscarContaPorNumero();
            } else {
                setContaEncontrada(null);
                setErro('');
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [numeroConta]);

    return (
        <>
            <NavigationBar />
            {load 
                ? <Container className="d-flex justify-content-center mt-5">
                    <OrbitProgress variant="spokes" color="#5e65e4ff" size="medium" />
                  </Container>
                : <Container className='mt-2'>
                    <div className="row">
                        <div className="col-md-6">
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-md-6">
                            <Label>Número da Conta Corrente</Label>
                            <Input 
                                type="text" 
                                value={numeroConta} 
                                onChange={e => setNumeroConta(e.target.value)} 
                                placeholder="Digite o número da conta"
                            />
                            {contaEncontrada && (
                                <Alert variant="" className="mt-2 small py-2" style={{ color: "#5e65e4ff" }}>
                                    Conta encontrada: <strong>{contaEncontrada.numeroConta}</strong> - {contaEncontrada.cliente?.nomeCompleto}
                                </Alert>
                            )}

                            {erro && (
                                <Alert variant="" className="mt-2 small py-2" style={{ color: "#5e65e4ff" }}>
                                    {erro}
                                </Alert>
                            )}

                        </div>
                        <div className="col-md-6">
                            <Label>Status</Label>
                                <Select value={status} onChange={e => setStatus(e.target.value)}>
                                    {statusAplicacao.map(s => (
                                        <option key={s.value} value={s.value}>{s.label}</option>
                                    ))}
                                </Select>
                        </div>
                    </div>

                    <div className="mt-3 d-flex gap-2">
                         <Submit  value="Voltar" onClick={() => navigate('/aplicacoes')} />
                         <Submit value="Alterar" onClick={updateAplicacoes} disabled={!contaEncontrada || !tipo || !valor} />
                    </div>
                  </Container>
            }

            <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
                <Modal.Header closeButton>
                    <Modal.Title>Atualização - Aplicações</Modal.Title>
                </Modal.Header>
                <Modal.Body>Operação Efetuada com Sucesso!</Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleClose}>OK</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}