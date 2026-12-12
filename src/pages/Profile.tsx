
import { useEffect, useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiCalendar,
  FiBookOpen,
  FiLogOut,
  FiPlusCircle,
} from "react-icons/fi";
import { GiFern } from "react-icons/gi";
import { useAuth } from "../context/useAuth";
import { supabase } from "../services/supabase";
import { plantsData } from "../services/plantsData";
import useTitle from "../use.Title";

/* MAIN */

const ProfileWrapper = styled.main`
  min-height: 100vh;
  box-sizing: border-box;
  padding: 90px 5% 50px;

  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;

  background:
    linear-gradient(rgba(25, 43, 34, 0.72), rgba(25, 43, 34, 0.82)),
    url("images/wood.jpg");

  background-size: cover;
  background-position: center;
`;

const ProfileContainer = styled.div`
  width: 100%;
  max-width: 1150px;
  margin: auto;
`;

const LoadingMessage = styled.p`
  color: #f2e7ce;
  text-align: center;
  font-family: Georgia, serif;
`;

/* HEADER */

const PageHeading = styled.header`
  display: flex;
  align-items: center;
  gap: 22px;
  margin-bottom: 35px;

  > svg {
    font-size: 55px;
    color: #c4aa7e;
    flex-shrink: 0;
  }

  @media (max-width: 800px) {
    gap: 15px;
    display: flex;
    flex-direction:column-reverse;
    margin-bottom: 15px;

    > svg {
      font-size: 40px;
    }
  }
`;

const HeadingText = styled.div``;

const Eyebrow = styled.p`
  margin: 0 0 7px;
  color: #c4aa7e;
  font-size: 10px;
  letter-spacing: 3px;
`;

const MainTitle = styled.h1`
  margin: 0;
  color: #f2e7ce;
  font-family: Georgia, serif;
  font-size: clamp(26px, 4vw, 38px);
  font-weight: 400;
  letter-spacing: 1px;
`;

const Description = styled.p`
  margin-top: 10px;
  margin-bottom:10px;
  color: #e0d4bd;
  font-family: Georgia, serif;
  font-size: 14px;
  font-style: italic;
`;

/* CARDS  */

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.4fr;
  gap: 22px;
  align-items: stretch;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  box-sizing: border-box;
  padding: 30px;
  background: linear-gradient(
    to right,
    #d8c49c,
    #f2e7ce 12%,
    #f2e7ce 88%,
    #d8c49c
  );
  color: #493b2d;
  border: 1px solid #b59a65;
  border-radius: 4px;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.3),
    inset 0 0 20px rgba(120, 90, 50, 0.08);

  @media (max-width: 500px) {
    padding: 23px 18px;
  }
`;

const InformationCard = styled(Card)`
  display: flex;
  flex-direction: column;
`;

const CollectionCard = styled(Card)`
  display: flex;
  flex-direction: column;
`;

const SettingsCard = styled(Card)`
  grid-column: 1 / -1;
`;

/* SECTION TITLES */

const SectionTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 25px;
  padding-bottom: 14px;
  border-bottom: 1px solid #b59a65;

  color: #354d3b;
  font-family: Georgia, serif;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 1.5px;

  svg {
    font-size: 19px;
  }
`;

/*PERSONAL INFORMATION*/

const UserIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
`;

const Avatar = styled.div`
  width: 62px;
  height: 62px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #354d3b;
  color: #f2e7ce;
  font-size: 27px;
`;

const IdentityText = styled.div``;

const UserName = styled.h3`
  margin: 0;
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 400;
  color: #354d3b;
`;

const UserRole = styled.p`
  margin: 5px 0 0;
  font-size: 11px;
  letter-spacing: 1px;
  color: #806b4a;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 22px;
`;

const InfoIcon = styled.div`
  color: #49634b;
  font-size: 20px;
`;

const InfoText = styled.div`
  min-width: 0;
`;

const InfoLabel = styled.p`
  margin: 0 0 5px;
  color: #806b4a;
  font-size: 10px;
  letter-spacing: 1.5px;
`;

const InfoValue = styled.p`
  margin: 0;
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: 14px;
  overflow-wrap: anywhere;
`;

const AccountStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 20px;
  color: #49634b;
  font-size: 12px;
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #49634b;
`;

/* COLLECTION */

const CollectionDescription = styled.p`
  margin: -12px 0 25px;
  color: #806b4a;
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
`;

const CountersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;

  @media (max-width: 450px) {
    grid-template-columns: 1fr;
  }
`;

const CounterCard = styled.div`
  min-width: 0;
  padding: 22px 15px;
  text-align: center;
  background: rgba(181, 154, 101, 0.13);
  border: 1px solid rgba(181, 154, 101, 0.6);

  > svg {
    color: #49634b;
    font-size: 25px;
  }
`;

const CounterNumber = styled.p`
  margin: 10px 0 5px;
  color: #354d3b;
  font-family: Georgia, serif;
  font-size: 36px;
`;

const CounterTitle = styled.h3`
  margin: 0;
  color: #493b2d;
  font-family: Georgia, serif;
  font-size: 15px;
  font-weight: 400;
`;

const CounterDescription = styled.p`
  margin: 8px 0 0;
  color: #806b4a;
  font-size: 11px;
  line-height: 1.5;
`;

const CollectionActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  
  gap: 12px;
  margin-top: auto;
  padding-top: 25px;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const ActionLink = styled(Link)`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 13px 20px;
  background: #354d3b;
  color: #f2e7ce;
  text-decoration: none;
  font-size: 11px;
  letter-spacing: 1px;
  transition: background 0.2s;

  &:hover {
    background: #49634b;
  }

 max-width:300px;
`;

const PrimaryLink = styled(ActionLink)`
  gap: 9px;
  flex: 1;
`;

const SecondaryLink = styled(ActionLink)`
  gap: 9px;
  background: transparent;
  color: #354d3b;
  border: 1px solid #49634b;

  &:hover {
    color: #f2e7ce;
  }
`;

/* SETTINGS*/

const SettingsDescription = styled.p`
  margin: -10px 0 20px;
  color: #806b4a;
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
`;

const LogoutButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border: 1px solid #8a5546;
  background: transparent;
  color: #8a5546;
  font-size: 11px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #8a5546;
    color: #f2e7ce;
  }
`;

const ErrorMessage = styled.p`
  color: #9b4134;
  font-size: 13px;
`;

/* FOOTER */

const FooterText = styled.p`
  margin: 30px 0 0;
  color: #c4aa7e;
  text-align: center;
  font-size: 9px;
  letter-spacing: 2px;
`;




const Profile = () => {

  useTitle("Account")

  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  //numero piante aggiunte personalmente dall'utente
  const [userPlantCount, setUserPlantCount] = useState<number | null>(null);

//recup il numero delle piante personali da database
useEffect(() => {
  const fetchPlantCount = async () => {
    if (!user) {
      setUserPlantCount(0)
      return
    }
    setUserPlantCount(null)

    const { count, error } = await supabase
      .from("plants")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)

    if (error) {
      console.error("Error fetching plant count:", error)
      return
    }
    setUserPlantCount(count ?? 0)
  }
  fetchPlantCount()
}, [user])


  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    "Botanist";

  const registrationDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Non disponibile";

  const handleLogout = async () => {
    try {
      setError("");
      await signOut();
      navigate("/");
    } catch {
      setError("Non è stato possibile uscire dall'account.");
    }
  };

  if (loading) {
    return (
      <ProfileWrapper>
        <LoadingMessage>Loading your botanical cabinet...</LoadingMessage>
      </ProfileWrapper>
    );
  }

  if (!user) {
    return (
      <ProfileWrapper>
          <GiFern />
          <MainTitle>Il tuo erbario ti aspetta</MainTitle>
          <Description>
            Accedi al tuo account per visualizzare il tuo profilo personale.
          </Description>
          <ActionLink to="/login">ACCEDI</ActionLink>
      </ProfileWrapper>
    );
  }

  return (
    <ProfileWrapper>
      <ProfileContainer>
        <PageHeading>
          <GiFern />
          <HeadingText>
            <Eyebrow>YOUR PERSONAL BOTANICAL CABINET</Eyebrow>
            <MainTitle>Il mio account</MainTitle>
            <Description>
              Il tuo spazio personale nel mondo dell'Herbarium.
            </Description>
          </HeadingText>
        </PageHeading>

        <ContentGrid>
          {/* PERSONAL INFORMATION */}
          <InformationCard>
            <SectionTitle>
              <FiUser />
              PERSONAL INFORMATION
            </SectionTitle>

            <UserIdentity>
              <Avatar>
                <FiUser />
              </Avatar>

              <IdentityText>
                <UserName>{displayName}</UserName>
                <UserRole>Herbarium member</UserRole>
              </IdentityText>
            </UserIdentity>

            <InfoRow>
              <InfoIcon>
                <FiMail />
              </InfoIcon>
              <InfoText>
                <InfoLabel>EMAIL ADDRESS</InfoLabel>
                <InfoValue>{user.email}</InfoValue>
              </InfoText>
            </InfoRow>

            <InfoRow>
              <InfoIcon>
                <FiCalendar />
              </InfoIcon>
              <InfoText>
                <InfoLabel>MEMBER SINCE</InfoLabel>
                <InfoValue>{registrationDate}</InfoValue>
              </InfoText>
            </InfoRow>

            <AccountStatus>
              <StatusDot />
              Account attivo
            </AccountStatus>
          </InformationCard>

          {/* BOTANICAL COLLECTION */}
          <CollectionCard>
            <SectionTitle>
              <GiFern />
              MY BOTANICAL COLLECTION
            </SectionTitle>

            <CollectionDescription>
              Scopri e gestisci la tua collezione botanica.
            </CollectionDescription>

            <CountersGrid>
              <CounterCard>
                <FiBookOpen />
                
                <CounterNumber> 
                  {userPlantCount === null ? "—" : plantsData.length + userPlantCount}
                </CounterNumber>
                
                <CounterTitle>Le mie piante</CounterTitle>

                <CounterDescription>
                  Tutte le piante presenti nel tuo erbario
                </CounterDescription>
              </CounterCard>

              <CounterCard>
                <FiPlusCircle />
                
                <CounterNumber>
                  {userPlantCount === null ? "—" : userPlantCount}
                </CounterNumber>

                <CounterTitle>Piante aggiunte</CounterTitle>
                <CounterDescription>
                  Le piante che hai inserito personalmente
                </CounterDescription>
              </CounterCard>
            </CountersGrid>

            <CollectionActions>
              <PrimaryLink to="/herbarium">
                <FiBookOpen />
                OPEN MY HERBARIUM
              </PrimaryLink>

              <SecondaryLink to="/add-plant">
                <FiPlusCircle />
                ADD A NEW PLANT
              </SecondaryLink>
            </CollectionActions>
          </CollectionCard>

          {/* ACCOUNT SETTINGS */}
          <SettingsCard>
            <SectionTitle>
              <FiUser />
              ACCOUNT SETTINGS
            </SectionTitle>

            <SettingsDescription>
              Gestisci la tua sessione personale.
            </SettingsDescription>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <LogoutButton onClick={handleLogout}>
              <FiLogOut />
              LOG OUT
            </LogoutButton>
          </SettingsCard>
        </ContentGrid>

        <FooterText>
          HERBARIUM · A PERSONAL COLLECTION OF BOTANICAL MEMORIES
        </FooterText>
      </ProfileContainer>
    </ProfileWrapper>
  );
};

export default Profile;

