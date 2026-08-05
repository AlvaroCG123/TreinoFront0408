import { CircleCheckBig, Pencil, RotateCcw, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import api from "../service/api"
import { useForm } from "react-hook-form"

interface DadosEstatisticas {
  convidados_total: number,
  confirmados: number
  pendentes: number,
}

interface DadosConvidado {
  id: number,
  nome_completo: string,
  email: string,
  telefone: string,
  checkin: boolean,
  mesa_id: number
}

const Dashboard = () => {

  const [ estatisticas, setEstatisticas ] = useState<DadosEstatisticas>({ convidados_total: 0, confirmados: 0, pendentes: 0 })
  const [ convidado, setConvidado ] = useState<DadosConvidado[]>([])
  const [ IdEditando, setIdEditando ] = useState<number | null>(null)

  const { handleSubmit, formState: { errors }, register, reset, setValue } = useForm<DadosConvidado>()

  async function DeletarConvidado(id: number) {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}`}}

      await api.delete(`/convidado/deletar/${id}`, headers)

      const confirmar = window.confirm("Voce tem certeza que deseja deletar esse conviadado?")
      if(!confirmar){
        return
      }

      ListaConvidados()
      DashboardEstatisticas()

      alert("Convidado deletado com Sucesso")
    } catch (error) {
      console.error("Erro no deletar: ", error)
    }
  }

  async function Checkin(id: number) {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}` } }

      const resposta = await api.patch(`/convidado/checkin/${id}`, null , headers)
      console.log(resposta)

      alert("Checkin Feito com Sucesso")

    ListaConvidados()
    DashboardEstatisticas()

    } catch (error) {
      console.error("Falha no Checkin: ", error)
    }
  }

  async function DesfazerCheckin(id: number) {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}` } }

      const resposta = await api.patch(`/convidado/desfazercheckin/${id}`, null , headers)
      console.log(resposta)

      const confirmar = window.confirm("Tem certeza que deseja desfazer o checkin?")
      if(!confirmar){
        return
      }
      
    ListaConvidados()
    DashboardEstatisticas()

    } catch (error) {
      console.error("Falha no Checkin: ", error)
    }
  }

  async function EnviarConvidado(dados: DadosConvidado) {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}` } }

      if(IdEditando){
        const resposta = await api.post(`/convidado/atualizar${IdEditando}`, dados, headers)
        alert("Convidado Editado com sucesso")
        console.log(resposta)
      }else{
        const resposta = await api.post("/convidado/criar", dados, headers)
        alert("Convidado Criado com sucesso")
        console.log(resposta)
      }

      reset()
    ListaConvidados()
    DashboardEstatisticas()

    } catch (error) {
      console.error("Falha na Criação: ", error)
    }
  }

  function PreencherFormulario(conviadadoSelecionado: DadosConvidado){
    setIdEditando(conviadadoSelecionado.id)
    setValue("nome_completo", conviadadoSelecionado.nome_completo)
    setValue("email", conviadadoSelecionado.email)
    setValue("telefone", conviadadoSelecionado.telefone)
    setValue("mesa_id", conviadadoSelecionado.mesa_id)
  }

  async function DashboardEstatisticas() {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}` } }

      const RespostaAPI = await api.get("/convidado/dashboard", headers)

      setEstatisticas(RespostaAPI.data)
    } catch (error) {
      console.error("Falha Do Dashboard: ", error)
    }
  }

  async function ListaConvidados() {
    try {
      const token = localStorage.getItem("@Wedding: token")
      const headers = { headers: { Authorization: `Bearer ${token}` } }

      const RespostaAPI = await api.get("/convidado/listar", headers)

      setConvidado(RespostaAPI.data)

    } catch (error) {
      console.error("Falha Da Lista de convidados: ", error)
    }
  }

  useEffect(() => {
    ListaConvidados()
    DashboardEstatisticas()
  }, [])

  return (
    <main className="min-h-screen bg-amber-100">
      <nav className="p-3 border border-b-amber-400">
        <h1 className="text-6xl text-green-800">DASHBOARD: ADMIN</h1>
      </nav>
      <section className="px-50 pt-10">
        <div className=" flex justify-center gap-50">
          <div className="bg-amber-50 h-55 w-60 rounded-2xl border border-t-10 text-center justify-center flex flex-col gap-1">
            <h1 className="text-3xl">TOTAL DE CONVIDADOS</h1>
            <h1 className="text-5xl">{estatisticas.convidados_total}</h1>
          </div>
          <div className="bg-amber-50 h-55 w-60 rounded-2xl border border-t-10 text-center justify-center flex flex-col gap-1">
            <h1 className="text-3xl">TOTAL DE CONFIRMADOS</h1>
            <h1 className="text-5xl">{estatisticas.confirmados}</h1>
          </div>
          <div className="bg-amber-50 h-55 w-60 rounded-2xl border border-t-10 text-center justify-center flex flex-col gap-1">
            <h1 className="text-3xl">TOTAL DE PENDENTES</h1>
            <h1 className="text-5xl">{estatisticas.pendentes}</h1>
          </div>
        </div>

        <div className=" flex justify-around">
          <div>
            <form onSubmit={handleSubmit(EnviarConvidado)} className="border p-10 bg-amber-50 flex flex-col max-w-90 rounded-2xl border-amber-300 m-10">
              <div className="flex justify-center text-center font-bold">
                <h1 className="text-4xl text-green-800">{IdEditando ? "Editar Convidado" : "Criar Convidado"}</h1>
              </div>
              <div className="my-4 flex flex-col">
                <h1 className="text-3xl text-green-800">Nome Completo</h1>
                <input {...register("nome_completo", { required: "Nome é obrigatório" })} type="text" className="border-2 p-2 rounded-2xl bg-white my-3 border-amber-300 " placeholder="nome completo" />
              {errors.nome_completo && <span className="text-red-600">{errors.nome_completo.message}</span>}
              </div>
              <div className="my-4 flex flex-col">
                <h1 className="text-3xl text-green-800">E-mail</h1>
                <input {...register("email", { required: "E-mail é obrigatório" })} type="email" className="border-2 p-2 rounded-2xl bg-white my-3 border-amber-300 " placeholder="E-mail" />
              {errors.email && <span className="text-red-600">{errors.email.message}</span>}
              </div>
              <div className="my-4 flex flex-col">
                <h1 className="text-3xl text-green-800">Telefone</h1>
                <input {...register("telefone", { required: "Telefone é obrigatório" })} type="text" className="border-2 p-2 rounded-2xl bg-white my-3 border-amber-300 " placeholder="Telefone" />
              {errors.telefone && <span className="text-red-600">{errors.telefone.message}</span>}
              </div>
              <div className="my-4 flex flex-col">
                <h1 className="text-3xl text-green-800">Mesa</h1>
                <input {...register("mesa_id", { required: "Mesa é obrigatório", valueAsNumber: true })} type="number" className="border-2 p-2 rounded-2xl bg-white my-3 border-amber-300 " placeholder="Mesa" />
              {errors.mesa_id && <span className="text-red-600">{errors.mesa_id.message}</span>}
              </div>
              <div className="flex justify-center mt-5 ">
                <button className="text-2xl bg-orange-700 text-white px-20 py-2 rounded-2xl cursor-pointer hover:bg-orange-800">{IdEditando ? "Atualizar" : "Criar"}</button>
              </div>
            </form>
          </div>

          <div>
            <table className="border bg-amber-50 border-amber-300 m-10 block">
              <thead className="">
                <tr className="border-2">
                  <th className="border text-center bg-green-800 text-white p-2 ">Nome</th>
                  <th className="border text-center bg-green-800 text-white p-2 ">Dados</th>
                  <th className="border text-center bg-green-800 text-white p-2 ">Mesa</th>
                  <th className="border text-center bg-green-800 text-white p-2 ">Status</th>
                  <th className="border text-center bg-green-800 text-white p-2 ">Ações</th>
                </tr>
              </thead>
              <tbody>
                {convidado.map(c => (
                  <tr key={c.id}>
                    <td className="border text-center p-2 font-semibold">{c.nome_completo}</td>
                    <td className="border text-center p-2 font-semibold"><div><p>{c.email}</p><p>{c.telefone}</p></div></td>
                    <td className="border text-center p-2 font-semibold">{c.mesa_id}</td>
                    <td className={`border text-center p-2 font-semibold ${c.checkin ? `text-green-800`: `text-red-800`}`}>{c.checkin ? "CONFIRMADO" : "PENDENTE"}</td>
                    <td className="border text-center p-2  font-semibold">
                      <div className="flex gap-2">
                        <Pencil onClick={()=>PreencherFormulario(c)} className="cursor-pointer"></Pencil>
                        <Trash2 onClick={()=> DeletarConvidado(c.id)} className="cursor-pointer"></Trash2>
                        <CircleCheckBig  onClick={()=> Checkin(c.id)} className="cursor-pointer" />
                        <RotateCcw onClick={()=>DesfazerCheckin(c.id)} className="cursor-pointer"></RotateCcw>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Dashboard