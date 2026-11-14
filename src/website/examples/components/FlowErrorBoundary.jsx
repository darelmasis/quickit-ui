import { Component } from "react";
import { Alert, Button } from "@/lib";

export default class FlowErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error(`[ExamplesPage] flow render failed: ${this.props.flowId}`, error);
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          color="danger"
          title="No se pudo mostrar este ejemplo"
          description="El resto de la página sigue disponible. Recarga para volver a intentar cargar esta demostración."
          actions={
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              onClick={() => window.location.reload()}
            >
              Recargar página
            </Button>
          }
        />
      );
    }

    return this.props.children;
  }
}
