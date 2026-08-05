import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import api from "../service/api"

interface FormLogin {
  email: string,
  senha: string
}

const Login = () => {

  const { formState: { errors }, handleSubmit, register } = useForm<FormLogin>()

  const navigate = useNavigate()

  async function HandleLogin(dados: FormLogin) {
    try {
      const RespostaApi = await api.post("/usuario/login", dados)

      localStorage.setItem("@Wedding: token", RespostaApi.data.token )
      localStorage.setItem("@Wedding: cargo", RespostaApi.data.usuario.cargo )

      if(RespostaApi.data.usuario.cargo === 'ADMIN'){
        navigate("/dashboard")
      }else if(RespostaApi.data.usuario.cargo === 'CERIMONIALISTA'){
        navigate("/cerimonialista")
      }

    } catch (error) {
      console.error("Falha no Login: ", error)
      alert("Falha no Login: Email ou Senha Inválida.")
    }
  }

  return (
    <main className="bg-amber-100 min-h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit(HandleLogin)} className="border p-10 bg-amber-50 flex flex-col max-w-90 rounded-2xl border-amber-300">
        <div className="flex justify-center">
        <h1 className="text-4xl text-green-800">Login</h1>
        </div>
        <div className="flex flex-col">
        <h1 className="text-3xl my-4 text-green-800">E-mail</h1>
        <input {...register("email", { required:"E-mail Obrigatório."})} className="border p-2 rounded-2xl bg-white " type="text" />
        {errors.email && <span className="text-red-600">{errors.email.message}</span>}
        </div>
        <div className="flex flex-col">
        <h1 className="text-3xl my-4 text-green-800">Senha</h1>
        <input {...register("senha", {required:"Senha obrigatória."})} className="border p-2 rounded-2xl bg-white" type="password" />
        {errors.senha && <span className="text-red-600">{errors.senha.message}</span>}
        </div>
        <div className="flex justify-center mt-5 ">
          <button className="text-2xl bg-orange-700 text-white px-20 py-2 rounded-2xl cursor-pointer hover:bg-orange-800">Entrar</button>
        </div>
      </form>
    </main>
  )
}

export default Login