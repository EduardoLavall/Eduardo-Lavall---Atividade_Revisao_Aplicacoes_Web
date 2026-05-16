import React, { useState } from 'react'
import { User, CreditCard, Phone, FileText, MapPin } from 'lucide-react'

export default function Cadastro(){
  const [form, setForm] = useState({ nome:'', cpf:'', telefone:'', rg:'', endereco:'' })
  const [success, setSuccess] = useState(false)

  function handleChange(e){
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  function handleSubmit(e){
    e.preventDefault()
    setSuccess(true)
    setTimeout(()=> setSuccess(false), 3500)
    setForm({ nome:'', cpf:'', telefone:'', rg:'', endereco:'' })
  }

  return (
    <section className="cadastro page-fade">
      <h2>Cadastro</h2>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Nome</label>
          <div className="input-with-icon">
            <User className="input-icon" size={16} />
            <input name="nome" value={form.nome} onChange={handleChange} required />
          </div>
        </div>

        <div className="field">
          <label>CPF</label>
          <div className="input-with-icon">
            <CreditCard className="input-icon" size={16} />
            <input name="cpf" value={form.cpf} onChange={handleChange} inputMode="numeric" />
          </div>
        </div>

        <div className="field">
          <label>Telefone</label>
          <div className="input-with-icon">
            <Phone className="input-icon" size={16} />
            <input name="telefone" value={form.telefone} onChange={handleChange} inputMode="tel" />
          </div>
        </div>

        <div className="field">
          <label>RG</label>
          <div className="input-with-icon">
            <FileText className="input-icon" size={16} />
            <input name="rg" value={form.rg} onChange={handleChange} />
          </div>
        </div>

        <div className="field">
          <label>Endereço</label>
          <div className="input-with-icon">
            <MapPin className="input-icon" size={16} />
            <input name="endereco" value={form.endereco} onChange={handleChange} />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn-primary">Cadastrar</button>
        </div>

        {success && (
          <div className="success-msg">Cadastro realizado com sucesso!</div>
        )}
      </form>
    </section>
  )
}
