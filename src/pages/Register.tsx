
import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { GiFern } from "react-icons/gi";
import { useAuth } from "../context/useAuth";
import useTitle from "../use.Title";


const RegisterWrapper = styled.main`
  min-height: 100vh;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px 25px;

  background:
    linear-gradient(rgba(25, 43, 34, 0.3), rgba(25, 43, 34, 0.3)),
    url("images/wood.jpg");

  background-size: cover;
  background-position: center;
`;

const RegisterCard = styled.div`
  width: min(75vw, 760px);
  min-height: 560px;
  height: auto;

  box-sizing: border-box;
  flex-shrink: 0;

  position: relative;
  isolation: isolate;

  display: flex;
  flex-direction: column;
  justify-content: center;

  padding: 45px 55px;

  background:
    linear-gradient(
      to right,
      #c8b58e 0%,
      #e8d9b8 5%,
      #f2e7ce 50%,
      #e5d4b0 95%,
      #bca47b 100%
    );

  color: #493b2d;

  border-left: 1px solid #ad9366;
  border-right: 1px solid #ad9366;

  box-shadow:
    0 25px 45px rgba(0, 0, 0, 0.4),
    inset 8px 0 15px rgba(80, 55, 30, 0.15),
    inset -8px 0 15px rgba(80, 55, 30, 0.12);

  /* Ricciolo superiore */
  &::before {
    content: "";
    position: absolute;

    top: -18px;
    left: -5px;

    width: calc(100% + 10px);
    height: 25px;

    background: linear-gradient(
      to bottom,
      #a98d61 0%,
      #d8c49c 25%,
      #f1e4c8 65%,
      #c4aa7e 100%
    );

    border-radius: 50% 50% 8px 8px / 45% 45% 8px 8px;
    box-shadow: 0 -4px 8px rgba(0, 0, 0, 0.2);
    z-index: -1;
  }

  /* Ricciolo inferiore */
  &::after {
    content: "";
    position: absolute;

    bottom: -18px;
    left: -5px;

    width: calc(100% + 10px);
    height: 25px;

    background: linear-gradient(
      to bottom,
      #c4aa7e 0%,
      #f1e4c8 35%,
      #d8c49c 75%,
      #a98d61 100%
    );

    border-radius: 8px 8px 50% 50% / 8px 8px 45% 45%;
    box-shadow: 0 5px 8px rgba(0, 0, 0, 0.25);
    z-index: -1;
  }

  @media (max-width: 600px) {
    width: 85vw;
    min-height: 0;
    height: auto;
    padding: 35px 25px;
    margin-top:30px;
  }
`;

const BotanicalIcon = styled.div`
  display: flex;
  justify-content: center;
  color: #49634b;
  font-size: 32px;
  margin-bottom: 10px;
`;

const Title = styled.h1`
  font-family: Georgia, serif;
  font-size: clamp(16px, 5vw, 20px);
  font-weight: 400;
  letter-spacing: 3px;
  margin: 0 0 8px;
`;

const Subtitle = styled.p`
  font-family: Georgia, serif;
  font-style: italic;
  color: #806b4a;
  font-size: 12px;
  margin: 0 0 8px;
`;

const RegisterForm = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 24px;
  row-gap: 14px;

  text-align: left;

  /* nome utente */
  & > div:nth-child(1) {
    grid-column: 1;
    grid-row: 1;
  }

  /* email */
  & > div:nth-child(2) {
    grid-column: 1;
    grid-row: 2;
  }

  /* password */
  & > div:nth-child(3) {
    grid-column: 2;
    grid-row: 1;
  }

  /* conferma password */
  & > div:nth-child(4) {
    grid-column: 2;
    grid-row: 2;
  }

  /* button */
  & > button {
    grid-column: 1 / -1;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    row-gap: 12px;

    & > div:nth-child(1),
    & > div:nth-child(2),
    & > div:nth-child(3),
    & > div:nth-child(4) {
      grid-column: 1;
      grid-row: auto;
    }
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const FieldLabel = styled.label`
  font-family: Georgia, serif;
  font-size: 12px;
  color: #493b2d;
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 13px;
  border: 1px solid #b59a65;
  border-radius: 4px;

  background: rgba(255, 255, 255, 0.35);
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: 14px;

  outline: none;

  &:focus {
    border-color: #49634b;
    box-shadow: 0 0 0 2px rgba(73, 99, 75, 0.15);
  }

  &::placeholder {
    color: #9a8b73;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 13px;
  margin-top: 8px;
  border: 1px solid #b59a65;
  border-radius: 4px;

  background: #354d3b;
  color: #f2e9d8;

  font-family: Georgia, serif;
  font-size: 15px;
  letter-spacing: 1px;

  cursor: pointer;
  transition: 0.2s ease;

  &:hover:not(:disabled) {
    background: #49634b;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Message = styled.p<{ $error?: boolean }>`
  font-size: 13px;
  line-height: 1.5;
  text-align: center;
  color: ${({ $error }) => ($error ? "#a13d32" : "#49634b")};
`;

const LoginText = styled.p`
  margin: 25px 0 0;
  font-family: Georgia, serif;
  font-size: 14px;
  color: #806b4a;
`;

const LoginLink = styled(Link)`
  color: #354d3b;
  font-weight: bold;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;


//states
const Register = () => {

  useTitle("Sign Up")

  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("");

  const [username, setUsername] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);



  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    setSuccess("")
  //password:
    if (password !== confirmPassword) {
      setError("Le password non coincidono.")
      return
    }

    if (password.length < 6) {
      setError("La password deve contenere almeno 6 caratteri.")
      return
    }

    try {
      setIsSubmitting(true)
      await signUp(email.trim(), password, username.trim())

  //svuoti campi dopo la registraz!
       setUsername("")
       setEmail("")
       setPassword("")
       setConfirmPassword("")

     setSuccess( "Registrazione completata! Se è richiesta la conferma email, controlla la tua casella di posta.")
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Si è verificato un errore durante la registrazione."
      );
    } finally {
      setIsSubmitting(false);
    }
  }



  return (
    <RegisterWrapper>
      <RegisterCard>
        <BotanicalIcon>
          <GiFern />
        </BotanicalIcon>

        <Title>JOIN THE HERBARIUM</Title>

        <Subtitle>
          Inizia la tua collezione botanica personale
        </Subtitle>

        <RegisterForm onSubmit={handleSubmit} autoComplete="off">

          <Field>
            <FieldLabel htmlFor="username">Nome utente</FieldLabel>
            <Input
              id="username"
              type="text"
              placeholder="Il tuo nome botanico"
              value={username}
              autoComplete="off"
              onChange={(event) => setUsername(event.target.value)}
              required
              minLength={2}
              maxLength={30}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>

            <Input
              id="email"
              type="email"
              placeholder="La tua email"
              value={email}
              autoComplete="off"
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>

            <Input
              id="password"
              type="password"
              placeholder="Almeno 6 caratteri"
              value={password}
              autoComplete="new-password"
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="confirmPassword">
              Conferma password
            </FieldLabel>

            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Ripeti la password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </Field>

          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registrazione..." : "Crea il tuo account"}
          </SubmitButton>
        </RegisterForm>

        {error && <Message $error>{error}</Message>}

        {success && (
          <Message>
            {success}
          </Message>
        )}

        {success && (
          <SubmitButton
            type="button"
            onClick={() => navigate("/login")}
          >
            Vai al login
          </SubmitButton>
        )}

        <LoginText>
          Hai già un account?{" "}
          <LoginLink to="/login">Accedi</LoginLink>
        </LoginText>
      </RegisterCard>
    </RegisterWrapper>
  );
};

export default Register;
