import { Popover } from "react-bootstrap";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";

function TooltipOverlay({ child, tooltip }) {
  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      {tooltip}
    </Tooltip>
  );

  const popover = (
    <Popover id="popover-basic" className="">
      <Popover.Header className="text-bg-dark">Weather Forecast</Popover.Header>
      <Popover.Body
        className="bg-secondary-subtle"
        dangerouslySetInnerHTML={{ __html: tooltip }}
      />
    </Popover>
  );

  return (
    <OverlayTrigger
      placement="top"
      delay={{ show: 250, hide: 400 }}
      overlay={popover}
    >
      {child}
    </OverlayTrigger>
  );
}

export default TooltipOverlay;
