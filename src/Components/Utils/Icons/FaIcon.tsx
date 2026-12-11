import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IFaIcon } from './IconsConfigs/FaIcons_I&T';
import { OverlayTrigger } from 'react-bootstrap';
import { getIconTitle } from './Function/Function';
import styled from 'styled-components';

export const FaIcon: React.FC<IFaIcon> = (props) => {
  const {
    icon,
    titleBody,
    titleHeader,
    onClick,
    onClickArgs,
    onMouseOver,
    onMouseOut,
    styleContainer,
    position = 'top',
    className,
    style,
    children,
  } = props;

  const safeTitleHeader =
    typeof titleHeader === 'string'
      ? titleHeader
      : Array.isArray(titleHeader)
      ? titleHeader[0]
      : '';

  const overlay = getIconTitle(titleBody, safeTitleHeader);




  const shouldRenderIcon = () => 
    children ? children :
    typeof icon === 'number' ? (
      <div className="number">{icon}</div>
    ) : (
      <FontAwesomeIcon
        style       = {style}
        icon        = {icon}
        onClick     = {(event) => onClick && onClick(onClickArgs ?? event)}
        onMouseOver = {()=> onMouseOver && onMouseOver()}
        onMouseOut  = {()=> onMouseOut && onMouseOut()}
      />
    );

  return (
    <Container className={['faicon-box', className].filter(Boolean).join(' ')} style={styleContainer}>
      {overlay ? (
        <OverlayTrigger
          trigger       = {['hover', 'focus']}
          placement     = {position}
          delay         = {{ show: 300, hide: 50 }}
          overlay       = {overlay}
          popperConfig  = {{
            modifiers: [
              {
                name: 'preventOverflow',
                options: { boundary: 'viewport' },
              },
            ],
          }}
        >
          <span>{shouldRenderIcon()}</span>
        </OverlayTrigger>
      ) : (
        shouldRenderIcon()
      )}
    </Container>
  );
};

const Container = styled.div`
  width           : 20px;
  height          : 20px;
  cursor          : pointer;
  display         : flex;
  justify-content : center;
  align-items     : center;

  .number {
    font-weight : bolder;
    font-size   : 0.9rem;
  }
`;



