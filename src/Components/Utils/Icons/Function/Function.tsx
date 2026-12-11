
import { Popover, Tooltip } from 'react-bootstrap';
import styled from 'styled-components';


export const getIconTitle = (titleBody?: React.ReactNode, titleHeader?: string) => {
  if (titleHeader) {
    return (
      <StyledPopover id="popover-positioned-top">
        <Popover.Header as="h3">{titleHeader}</Popover.Header>
        <Popover.Body>{titleBody}</Popover.Body>
      </StyledPopover>
    );
  }

  if (titleBody) {
    return (
      <StyledTooltip id="tooltip">
        {titleBody}
      </StyledTooltip>
    );
  }

  return null;
};


const StyledPopover = styled(Popover)`
  z-index   : 99999;
  opacity   : 0;
  transition: opacity 0.15s ease-in-out;

  &.show {
    opacity : 1;
  }
`;

const StyledTooltip = styled(Tooltip)`
  z-index   : 999999;
  opacity   : 0;
  transition: opacity 0.15s ease-in-out;

  &.show {
    opacity: 1;
  }
`;