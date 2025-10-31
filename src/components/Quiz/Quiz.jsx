import React  from 'react';
import styled from 'styled-components';

  function Quiz() {
    const [answerOne, setAnswerOne] = React.useState("");
    const [feedbackOne, setFeedbackOne] = React.useState("");
    const [answerTwo, setAnswerTwo] = React.useState("");
    const [feedbackTwo, setFeedbackTwo] = React.useState("");
    const [answerThree, setAnswerThree] = React.useState("");
    const [feedbackThree, setFeedbackThree] = React.useState("");
    const answerOneRef = React.useRef("");
    const answerTwoRef = React.useRef("");
    const answerThreeRef = React.useRef("");
    

    const id = React.useId();

    const handleAnswerOne = () => {
      if (answerOne === 'Sudan') {
        setFeedbackOne("✅ Correct, the answer is Sudan!")
      } else {
        setFeedbackOne("❌ Incorrect, try again.")
      }
    }
    const handleAnswerTwo = () => {
      if (answerTwo === 'Nile') {
        setFeedbackTwo("✅ Correct, the answer is Nile!")
      } else {
        setFeedbackTwo("❌ Incorrect, try again.")
      }
    }
    const handleAnswerThree = () => {
      if (answerThree === 'Kwame Nkrumah') {
        setFeedbackThree("✅ Correct, the answer is Kwame Nkrumah!")
      } else {
        setFeedbackThree("❌ Incorrect, try again.")
      }
    }
     
  
    const COUNTRIES = ['Ghana',
      'Nigeria',
      'Senegal',
      'South Africa',
      'Ethiopia',
      'Sudan'
    ]

    const RIVERS = ['Congo',
      'Niger', 
      'Limpopo', 
      'Nile', 
      'Orange',
      'Zambezi' 
    ]

    const PRESIDENTS = ['George Washington',
      'Bill Clinton',
      'Nelson Mandela',
      'Kwame Nkrumah',
      'Jomo Kenyatta',
      'Patrice Lumumba'
    ]

    return (
      <Wrapper>
        <Form onSubmit={(e) => {
          e.preventDefault();
        }}>
          <Fieldset>
            <Legend>
              African History Quiz
            </Legend>
            <Question>
              1. Which African Nation has more
              pyramids than Egypt?
            </Question>
            {COUNTRIES.map((option) => (
              <Container key={option}>
                <input 
                  type='radio'
                  id={`${id}-${option}`}
                  name='question-one'
                  value={option}
                  checked={option === answerOne}
                  onChange={(e) => {
                    answerOneRef.current = e.target.value;
                    setAnswerOne(e.target.value);
                    console.log(answerOneRef.current);
                  }
                  } 
                />
                <Label htmlFor={`${id}-${option}`}>
                  {option}
                </Label>
              </Container>
            ))}
            <CheckButton onClick={handleAnswerOne}>Check Answer</CheckButton>
            {feedbackOne && <Feedback>{feedbackOne}</Feedback>}
            <Question>
              2. Which river is associated with Ancient Egypt?
            </Question>
            {RIVERS.map((option) => (
              <Container key={option}>
                <input 
                  type='radio'
                  id={`${id}-${option}`}
                  name='question-two'
                  value={option}
                  checked={option === answerTwo}
                  onChange={(e) => {
                    answerTwoRef.current = e.target.value;
                    setAnswerTwo(e.target.value);
                    console.log(answerTwoRef.current);
                  }
                  } 
                />
                <Label htmlFor={`${id}-${option}`}>
                  {option}
                </Label>
              </Container>
            ))}
            <CheckButton onClick={handleAnswerTwo}>Check Answer</CheckButton>
            {feedbackTwo && <Feedback>{feedbackTwo}</Feedback>}
            <Question>
              3. Who was the first president of Ghana after colonial independence?
            </Question>
            {PRESIDENTS.map((option) => (
              <Container key={option}>
                <input 
                  type='radio'
                  id={`${id}-${option}`}
                  name='question-three'
                  value={option}
                  checked={option === answerThree}
                  onChange={(e) => {
                    answerThreeRef.current = e.target.value;
                    setAnswerThree(e.target.value);
                    console.log(answerThreeRef.current);
                  }
                  } 
                />
                <Label htmlFor={`${id}-${option}`}>
                  {option}
                </Label>
              </Container>
            ))}
            <CheckButton onClick={handleAnswerThree}>Check Answer</CheckButton>
            {feedbackThree && <Feedback>{feedbackThree}</Feedback>}
          </Fieldset>
        </Form>
      </Wrapper>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    flex-direction: row;
    width: 100vw;
    min-height: 100vh;
    justify-content: center;
    align-items: flex-start;
    background-color: hsl(39deg 100% 50%);
    overflow-y: auto;
    padding: 40px 0;
  `;

  const Form = styled.form`
    display: flex;
    padding: 15px;
    gap: 15px;
    width: 600px;
    background: hsl(0deg 0% 100%);;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  `;

  const Feedback = styled.p`
    font-size: 1.25rem;
    font-weight: 450;
    margin-top: 15px;
    color: ${({ children }) => (
      children.includes("Correct") ? "hsl(145, 60%, 35%)" : "hsl(0, 70%, 50%)"
    )};
  `;

  const CheckButton = styled.button`
    background-color: hsl(39deg 100% 50%);
    margin-top: 15px;
    
    &:hover {
      background-color: hsl(0deg 0% 0%);
      color: hsl(0deg 0% 100%);
    }
  `;

  const Question = styled.p`
    font-size: 1.25rem;
    font-weight: 450;
  `;

  const Label = styled.label`
    font-size: 1.25rem;
    font-weight: 450;
  `;

  
 const Legend = styled.legend`
    font-size: 1.5rem;
    font-weight: 600;
  `;

  const Container = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  `;

  const Fieldset = styled.fieldset`
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 10px;
  `;

 

export default Quiz;