import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/api/api";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";

export default function Login() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (formData: FormData) => {
        setError("");
        setLoading(true);

        const username = formData.get("username") as string;
        const password = formData.get("password") as string;

        const result = await login({ username, password });

        if (result.success) {
            navigate("/");
        } else {
            setError("Usuario o contraseña incorrectos");
        }

        setLoading(false);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6">
            <div className="w-full max-w-sm space-y-6">

                <div className="text-center">
                    <h1 className="text-2xl font-bold">Iniciar sesión</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        ¿No tienes cuenta?{" "}
                        <a href="/register" className="text-primary underline underline-offset-4">
                            Regístrate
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
                        {loading ? "Entrando..." : "Entrar"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
