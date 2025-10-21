import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { OrbitProgress } from "react-loading-indicators";
import NavigationBar from '../../components/navigationbar';
import { Label, Input, Select, Submit } from "./style";
import { Client } from '../../api/client';
import { getPermissions } from '../../service/PermissionService';
import { getDataUser } from '../../service/UserService';
import styled from 'styled-components';

// Mensagem de erro
const ErrorMessage = styled.div`
    color: #321be4ff;
    font-size: 14px;
    margin-top: 5px;
`;

export default function CreateConta() {
    const [numeroConta, setNumeroConta] = useState('');
    const [numeroAgencia, setNumeroAgencia] = useState('0001');
    const [saldo, setSaldo] = useState('');
    const [clienteId, setClienteId] = useState('');
    const [clientes, setClientes] = useState([]);
    const [load, setLoad] = useState(true);
    const navigate = useNavigate();
    const permissions = getPermissions();
    const dataUser = getDataUser();
    const [erroNumeroConta, setErroNumeroConta] = useState(false);

    function fetchData() {
        setLoad(true);
        setTimeout(() => {
            Client.get('clientes')
                .then(res => setClientes(res.data.data))
                .catch(console.error)
                .finally(() => setLoad(false));
        }, 500);
    }

    function verifyPermission() {
        if (!dataUser) navigate('/login');
        else if (permissions.createConta === 0) navigate(-1);
    }

    useEffect(() => {
        verifyPermission();
        fetchData();
    }, []);

    function validarConta() {
        return numeroConta.length === 6;
    }

    function sendData() {
        if (!validarConta()) {
            setErroNumeroConta(true);
            return;
        }
        const conta = {
            numeroConta,
            numeroAgencia,
            saldo: saldo ? parseFloat(saldo) : 0,
            clienteId
        };

        Client.post('contas', conta)
            .then(() => navigate('/conta'))
            .catch(console.error);
    }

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
                            <Label>Número da Conta</Label>
                            <div className="d-flex gap-2">
                                <Input
                                    type="text"
                                    value={numeroConta}
                                    onChange={e => {
                                        setNumeroConta(e.target.value);
                                        setErroNumeroConta(false);
                                    }}
                                    placeholder="Digite o número da conta (min. 6)"
                                />
                            </div>
                            {erroNumeroConta && <ErrorMessage>O número da conta deve ter 6 dígitos.</ErrorMessage>}
                        </div>
                        <div className="col-md-6">
                            <Label>Número da Agência</Label>
                            <Input
                                type="text"
                                value={numeroAgencia}
                                onChange={e => setNumeroAgencia(e.target.value)}
                                placeholder="Digite o número da agência"
                            />
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-md-6">
                            <Label>Saldo Inicial</Label>
                            <Input
                                type="number"
                                value={saldo}
                                onChange={e => setSaldo(e.target.value)}
                                placeholder="Digite o saldo inicial"
                                step="0.01"
                            />
                        </div>
                        <div className="col-md-6">
                            <Label>Cliente</Label>
                            <Select value={clienteId} onChange={e => setClienteId(e.target.value)}>
                                <option value="">Selecione o cliente</option>
                                {clientes.map(c => (
                                    <option key={c.id} value={c.id}>{c.nomeCompleto} - {c.cpf}</option>
                                ))}
                            </Select>
                        </div>
                    </div>

                    <div className="mt-3 d-flex gap-2">
                        <Submit value="Voltar" onClick={() => navigate('/conta')} />
                        <Submit value="Cadastrar" onClick={sendData} />
                    </div>
                </Container>
            }
        </>
    );
}
