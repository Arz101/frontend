import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "@/api/api";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";

export default function Register() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (form: FormData) => {
        setError("");
        setLoading(true);

        const username = form.get("username") as string;
        const email = form.get("email") as string;
        const password = form.get("password") as string;

        const result = await register({username, email, password});

        if (result.success) {
            navigate("/login");
        } else {
            setError("Usuario o email ya existen");
        }

        setLoading(false);

    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6">
            <div className="w-full max-w-sm space-y-6">

                <div className="text-center">
                    <h1 className="text-2xl font-bold">Registrarse</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        ¿Ya tienes cuenta?{" "}
                        <a href="/login" className="text-primary underline underline-offset-4">
                            Inicia sesión
                        </a>
                    </p>
                </div>

                <form action={handleSubmit} className="space-y-4">
                    <FieldGroup>

                        <Field>
                            <FieldLabel htmlFor="username">Usuario</FieldLabel>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                required
                                className="flex h-8 w-full border border-input bg-background px-3 py-1 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring/50 placeholder:text-muted-foreground"
                                placeholder="tu_usuario"
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <input
                                id="email"
                                name="email"
                                type="text"
                                required
                                className="flex h-8 w-full border border-input bg-background px-3 py-1 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring/50 placeholder:text-muted-foreground"
                                placeholder="email"
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="flex h-8 w-full border border-input bg-background px-3 py-1 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring/50 placeholder:text-muted-foreground"
                                placeholder="••••••••"
                            />
                        </Field>

                    </FieldGroup>

                    {error && <FieldError>{error}</FieldError>}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Registrando..." : "Registrar"}
                    </Button>
                </form>
            </div>
        </div>
    );
}