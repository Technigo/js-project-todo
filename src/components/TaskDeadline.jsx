import styled from "styled-components";
import dayjs from "dayjs";

export const TaskDeadline = ({ deadline, children }) => {
  
  const isOverDue = dayjs().isAfter(dayjs(deadline), "day");

  return(
    <>
    <StyledParagraph $isOverDue={isOverDue}><i>Deadline: {children}</i></StyledParagraph>
    </>
  );
}

const StyledParagraph = styled.p`
  color: ${props => props.$isOverDue ? props => props.theme.colors.button.overdue : props => props.theme.colors.main.secondaryText};
`;