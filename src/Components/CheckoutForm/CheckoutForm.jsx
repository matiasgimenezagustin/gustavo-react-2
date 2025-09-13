import React from 'react'
import './CheckoutForm.css'

function CheckoutForm({ register, errors, onSubmit, isValid, isSubmitting, handleSubmit }) {
    return (
        <form className="checkout-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <fieldset className="form-fieldset">
                <legend className="sr-only">Formulario de contacto</legend>

                <div className="form-row">
                    <label htmlFor="name">Nombre</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Tu nombre"
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        {...register('name', {
                            required: 'El nombre es obligatorio',
                            minLength: { value: 2, message: 'Mínimo 2 caracteres' },
                            maxLength: { value: 50, message: 'Máximo 50 caracteres' }
                        })}
                    />
                    {errors.name && (
                        <p id="name-error" role="alert" className="error">{errors.name.message}</p>
                    )}
                </div>

                <div className="form-row">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="tu@ejemplo.com"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        {...register('email', {
                            required: 'El email es obligatorio',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Ingresa un email válido'
                            }
                        })}
                    />
                    {errors.email && (
                        <p id="email-error" role="alert" className="error">{errors.email.message}</p>
                    )}
                </div>

                <div className="form-row">
                    <label htmlFor="phone">Teléfono</label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="+54 9 11 1234 5678"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        {...register('phone', {
                            required: 'El teléfono es obligatorio',
                            minLength: { value: 7, message: 'Número demasiado corto' },
                            maxLength: { value: 25, message: 'Número demasiado largo' },
                            pattern: {
                                value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/,
                                message: 'Ingresa un número de teléfono válido'
                            }
                        })}
                    />
                    {errors.phone && (
                        <p id="phone-error" role="alert" className="error">{errors.phone.message}</p>
                    )}
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!isValid || isSubmitting}
                        aria-disabled={!isValid || isSubmitting}
                    >
                        {isSubmitting ? 'Enviando...' : 'Enviar'}
                    </button>
                </div>
            </fieldset>
        </form>
    )
}

export default CheckoutForm
