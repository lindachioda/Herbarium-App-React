
import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { GiFern } from "react-icons/gi";
import { useAuth } from "../context/useAuth";
import useTitle from "../use.Title";



const LoginWrapper = styled.main`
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

//pergamena
const LoginCard = styled.div`
  width: min(50vw, 400px);
  height: min(85vh, 580px);
  box-sizing: border-box;
  flex-shrink: 0;
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 45px 35px;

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
    height: 80vh;
    padding: 30px 25px;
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
  text-align: center;
  margin: 0 0 8px;
`;


const Subtitle = styled.p`
  font-family: Georgia, serif;
  font-style: italic;
  color: #806b4a;
  font-size: 12px;
  text-align: center;
  margin: 0 0 20px;
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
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
  font-size: 14px;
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
  text-align: center;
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


const Login = () => {

  useTitle("Log In")

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      await signIn(email, password)
  //svuoto i campi dopo il login !!!!!
        setEmail("")
        setPassword("")
        navigate("/herbarium")

      } catch (err) {
        if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LoginWrapper>
      <LoginCard>
        <BotanicalIcon>
          <GiFern />
        </BotanicalIcon>

        <Title>WELCOME BACK</Title>

        <Subtitle>
          Continua la tua esperienza botanica
        </Subtitle>

        <LoginForm onSubmit={handleSubmit} autoComplete="off">
          <Field>
            <FieldLabel htmlFor="email">
              Email
            </FieldLabel>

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
            <FieldLabel htmlFor="password">
              Password
            </FieldLabel>

            <Input
              id="password"
              type="password"
              placeholder="La tua password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="new-password"
              required
            />
          </Field>

          {error && <Message $error>{error}</Message>}

          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Entering..." : "Accedi all'Herbarium"}
          </SubmitButton>
        </LoginForm>

        <LoginText>
          Non hai ancora un account?{" "}
          <LoginLink to="/register">
            Creane uno
          </LoginLink>
        </LoginText>
      </LoginCard>
    </LoginWrapper>
  );
};

export default Login;