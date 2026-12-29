import { useEffect, useRef } from 'react';

/**
 * Higher-Order Component that logs mount, unmount, and props updates
 * with an ISO/local timestamp both to the browser console and an optional callback.
 */
function withLogger(WrappedComponent, componentLabel) {
  const displayName =
    componentLabel || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function LoggedComponent(props) {
    const { onLoggerEvent, ...forwardedProps } = props;
    const isFirstRender = useRef(true);
    const prevPropsRef = useRef(forwardedProps);

    const emit = (eventType, details) => {
      const timestamp = new Date().toLocaleTimeString();
      const message = `[${timestamp}] ${displayName} :: ${eventType}${details ? ` — ${details}` : ''}`;
      console.info(message);
      if (typeof onLoggerEvent === 'function') {
        onLoggerEvent({ id: `${Date.now()}-${Math.random()}`, timestamp, displayName, eventType, details });
      }
    };

    useEffect(() => {
      emit('MOUNT', 'Component mounted to DOM');
      return () => {
        emit('UNMOUNT', 'Component removed from DOM');
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        prevPropsRef.current = forwardedProps;
        return;
      }

      const changedKeys = Object.keys({ ...prevPropsRef.current, ...forwardedProps }).filter(
        (key) => prevPropsRef.current[key] !== forwardedProps[key]
      );

      if (changedKeys.length > 0) {
        emit('PROPS_UPDATE', `Changed props: ${changedKeys.join(', ')}`);
      }
      prevPropsRef.current = forwardedProps;
    });

    return <WrappedComponent {...forwardedProps} />;
  }

  LoggedComponent.displayName = `withLogger(${displayName})`;
  return LoggedComponent;
}

export default withLogger;
