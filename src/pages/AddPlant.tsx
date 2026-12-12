
import { useState, type FormEvent, type ChangeEvent } from "react";
import styled from "styled-components";
import { GiFern } from "react-icons/gi";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/useAuth";
import useTitle from "../use.Title";


//STILI!!!!!
const AddPlantWrapper = styled.main`
  min-height: 100vh;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center; 
  padding: 100px 30px 60px;

  background:
    linear-gradient(rgba(25, 43, 34, 0.3), rgba(25, 43, 34, 0.3)),
    url("images/wood.jpg");

  background-size: cover;
  background-position: center;
`;

const PlantCard = styled.div`
  width: min(100%, 1100px);
  box-sizing: border-box;
  padding: 45px 55px;
  position: relative;
  isolation: isolate;

  background: linear-gradient(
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

  &::before {
    content: "";
    position: absolute;
    top: -18px;
    left: -5px;
    width: calc(100% + 10px);
    height: 25px;
    background: linear-gradient(
      to bottom,
      #a98d61,
      #d8c49c 25%,
      #f1e4c8 65%,
      #c4aa7e
    );
    border-radius: 50% 50% 8px 8px / 45% 45% 8px 8px;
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
      #c4aa7e,
      #f1e4c8 35%,
      #d8c49c 75%,
      #a98d61
    );
    border-radius: 8px 8px 50% 50% / 8px 8px 45% 45%;
    z-index: -1;
  }

  @media (max-width: 650px) {
    padding: 35px 22px;
    margin-top:10px;
  }
`;

const PageHeader = styled.header`
  text-align: center;
  margin-bottom: 40px;
`;

const BotanicalIcon = styled.div`
  display: flex;
  justify-content: center;
  color: #49634b;
  font-size: 35px;
  margin-bottom: 10px;
`;

const Title = styled.h1`
  font-family: Georgia, serif;
  font-size: clamp(18px, 3vw, 23px);
  font-weight: 400;
  letter-spacing: 3px;
  margin: 0 0 10px;
  text-align: center;
`;

const Subtitle = styled.p`
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
  color: #806b4a;
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const TopSection = styled.div`
  display: grid;
  grid-template-columns: 0.8fr 1.2fr 1.3fr;
  gap: 30px;
  align-items: start;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const ImageSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const IdentitySection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 17px;
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const SectionTitle = styled.h2`
  font-family: Georgia, serif;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 2px;
  color: #49634b;
  margin: 0 0 0;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(128, 107, 74, 0.4);
`;

const ImagePreview = styled.div`
  width: 100%;
  max-width: 280px;
  aspect-ratio: 3 / 4;

  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  background: rgba(255, 255, 255, 0.2);
  border: 1px dashed #a98d61;

  @media (max-width: 650px) {
    max-width: 170px;
    margin-top: 15px;
  }
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  color: #8b7858;
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 13px;

  svg {
    font-size: 55px;
    color: #71836a;
  }
`;

const UploadLabel = styled.label`
  margin-top: 18px;
  margin-bottom: 18px;
  padding: 12px 20px;
  background: #354d3b;
  color: #f2e7ce;
  font-family: Georgia, serif;
  font-size: 11px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #49634b;
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

const SmallText = styled.p`
  font-family: Georgia, serif;
  font-size: 11px;
  font-style: italic;
  color: #806b4a;
  text-align: center;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
`;

const FieldLabel = styled.label`
  font-family: Georgia, serif;
  font-size: 12px;
  color: #5d4c36;
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 13px;
  border: 1px solid #b59a65;
  background: rgba(255, 255, 255, 0.28);
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: 13px;
  outline: none;

  &::placeholder {
    color: #a18d6c;
    font-style: italic;
  }

  &:focus {
    border-color: #49634b;
    background: rgba(255, 255, 255, 0.45);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  box-sizing: border-box;
  padding: 12px 13px;
  border: 1px solid #b59a65;
  background: rgba(255, 255, 255, 0.28);
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: 13px;
  resize: vertical;
  outline: none;

  &::placeholder {
    color: #a18d6c;
    font-style: italic;
  }

  &:focus {
    border-color: #49634b;
    background: rgba(255, 255, 255, 0.45);
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  align-self: center;

  margin-top: 5px;
  padding: 15px 20px;

  border: none;
  background: #354d3b;
  color: #f2e7ce;

  font-family: Georgia, serif;
  font-size: 12px;
  letter-spacing: 1.5px;

  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #49634b;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Message = styled.p<{ $error: boolean }>`
  text-align: center;
  font-family: Georgia, serif;
  font-size: 13px;
  color: ${({ $error }) => ($error ? "#9b4134" : "#49634b")};
  line-height: 1.6;
`;

const RequiredNote = styled.p`
  text-align: center;
  font-family: Georgia, serif;
  font-size: 11px;
  font-style: italic;
  color: #806b4a;
  margin: 0;
`;





const AddPlant = () => {

  useTitle("Add Plant")

  const { user } = useAuth();

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
  name: "",
  scientificName: "",
  family: "",
  description: "",
  habitat: "",
  floweringPeriod: "",
  properties: "",
  });

  // Gestione dei campi del form
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Selezione e anteprima dell'immagine
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessageType("error");
      setMessage("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setMessageType("error");
      setMessage("The image must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    setImage(selectedFile);
    setMessage("");

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result as string);
    };

    reader.readAsDataURL(selectedFile);
  };

  // Salvataggio della pianta su Supabase
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formElement = event.currentTarget;

    if (!user) {
      setMessageType("error");
      setMessage("Please log in before adding a plant.");
      return;
    }

    if (!image) {
      setMessageType("error");
      setMessage("Please select a botanical illustration.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    let imagePath = "";

    try {
      // 1. Creiamo un percorso personale per l'immagine
      const fileExtension = image.name.split(".").pop()?.toLowerCase() || "jpg";
      imagePath = `${user.id}/${crypto.randomUUID()}.${fileExtension}`;

      // 2. Carichiamo l'immagine su Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("plant-images")
        .upload(imagePath, image, {
          cacheControl: "3600",
          upsert: false,
          contentType: image.type,
        });

      if (uploadError) {
        throw uploadError;
      }

      // 3. Salviamo le informazioni nella tabella plants
      const { error: insertError } = await supabase
        .from("plants")
        .insert({
          user_id: user.id,
          common_name: formData.name.trim(),
          scientific_name: formData.scientificName.trim(),
          family: formData.family.trim(),
          description: formData.description.trim(),
          habitat: formData.habitat.trim(),
          flowering_period: formData.floweringPeriod.trim(),
          properties: formData.properties.trim(),
          image_path: imagePath,
          is_public: false,
        });

      if (insertError) {
        throw insertError;
      }

      // 4. Confermiamo il salvataggio
      setMessageType("success");
      setMessage("Your plant has been successfully added to your personal herbarium!");

      // 5. Svuotiamo il form
      setFormData({
        name: "",
        scientificName: "",
        family: "",
        description: "",
        habitat: "",
        floweringPeriod: "",
        properties: "",
      });

      setImage(null);
      setPreview(null);
      formElement.reset()

    } catch (error) {
      // Se il salvataggio fallisce, eliminiamo l'immagine caricata
      if (imagePath) {
        await supabase.storage
          .from("plant-images")
          .remove([imagePath]);
      }

      console.error("Error saving plant:", error);

      setMessageType("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your plant."
      );
    } finally {
      setIsSubmitting(false);
    }
  };







  
return (
  <AddPlantWrapper>
    <PlantCard>
      <PageHeader>
        <BotanicalIcon>
          <GiFern />
        </BotanicalIcon>

        <Title>AGGIUNGI UNA NUOVA PIANTA</Title>

        <Subtitle>
          Registra una nuova scoperta botanica alla tua collezione!
        </Subtitle>
      </PageHeader>

      <Form onSubmit={handleSubmit}>
        <TopSection>
          {/* COLONNA 1: IMMAGINE */}
          <ImageSection>
            <SectionTitle>BOTANICAL ILLUSTRATION</SectionTitle>

            <ImagePreview>
              {preview ? (
                <PreviewImage src={preview} alt="Plant preview" />
              ) : (
                <ImagePlaceholder>
                  <GiFern />
                  <span>Illustrazione pianta</span>
                </ImagePlaceholder>
              )}
            </ImagePreview>

            <UploadLabel htmlFor="plant-image">
              {image ? "CAMBIA IMMAGINE" : "SCEGLI UN'IMMAGINE"}
            </UploadLabel>

            <HiddenInput
              id="plant-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
            />

            <SmallText>
              Seleziona una foto dal tuo dispositivo
            </SmallText>
          </ImageSection>

          {/* COLONNA 2: IDENTIFICAZIONE */}
          <IdentitySection>
            <SectionTitle>SPECIMEN IDENTIFICATION</SectionTitle>

            <Field>
              <FieldLabel>Nome comune *</FieldLabel>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Felce"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Nome scientifico *</FieldLabel>
              <Input
                name="scientificName"
                value={formData.scientificName}
                onChange={handleChange}
                placeholder="e.g. Pteridophyta"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Famiglia botanica</FieldLabel>
              <Input
                name="family"
                value={formData.family}
                onChange={handleChange}
                placeholder="e.g. Dryopteridaceae"
              />
            </Field>

            <Field>
              <FieldLabel>Periodo di fioritura</FieldLabel>
              <Input
                name="floweringPeriod"
                value={formData.floweringPeriod}
                onChange={handleChange}
                placeholder="e.g. Primavera - Estate"
              />
            </Field>
          </IdentitySection>

          {/* COLONNA 3: DESCRIZIONE */}
          <Section>
            <SectionTitle>BOTANICAL DESCRIPTION</SectionTitle>

            <Field>
              <FieldLabel>Descrizione *</FieldLabel>
              <TextArea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descrivi la pianta, il suo aspetto e le sue caratteristiche..."
                rows={4}
                required
              />
            </Field>

            <Field>
              <FieldLabel>Habitat Naturale</FieldLabel>
              <TextArea
                name="habitat"
                value={formData.habitat}
                onChange={handleChange}
                placeholder="Dove vive questa pianta in natura?"
                rows={3}
              />
            </Field>

            <Field>
              <FieldLabel>Proprietà</FieldLabel>
              <TextArea
                name="properties"
                value={formData.properties}
                onChange={handleChange}
                placeholder="Proprietà e benefici..."
                rows={3}
              />
            </Field>

            {message && (
              <Message $error={messageType === "error"}>
                {message}
              </Message>
            )}

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "SALVATAGGIO IN CORSO..."
                : "SALVA NEL MIO HERBARIUM"}
            </SubmitButton>

            <RequiredNote>* Required fields</RequiredNote>
          </Section>
        </TopSection>
      </Form>
    </PlantCard>
  </AddPlantWrapper>
);
}

export default AddPlant;


