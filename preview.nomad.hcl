job "ddagen-dev" {
  type = "service"
  namespace = "ddagen"

  group "ddagen-dev" {
    network {
      port "http" { }
    }

    service {
      name     = "ddagen-dev"
      port     = "http"
      provider = "nomad"
      tags = [
        "traefik.enable=true",
        "traefik.http.routers.ddagen-dev.rule=Host(`dev.ddagen.se`)||Host(`dev.d-dagen.se`)",
        "traefik.http.routers.ddagen-dev.tls.certresolver=default",
      ]
    }

    task "ddagen-dev" {
      driver = "docker"

      config {
        image = var.image_tag
        ports = ["http"]
      }

      template {
        data        = <<ENV
PORT={{ env "NOMAD_PORT_http" }}
{{ with nomadVar "nomad/jobs/ddagen-dev" }}
DATABASE_URL=postgres://ddagen-dev:{{ .db_password }}@postgres.dsekt.internal:5432/ddagen-dev
LOGIN_API_KEY={{ .login_api_key }}
SPAM_API_KEY={{ .spam_api_key }}
OIDC_PROVIDER={{ .oidc_provider }}
OIDC_ID={{ .oidc_id }}
OIDC_SECRET={{ .oidc_secret }}
APP_URL={{ .app_url }}
JWT_SECRET={{ .jwt_secret }}
{{ end }}
NODE_ENV=production
PLS_URL=http://pls.nomad.dsekt.internal
SPAM_URL=https://spam.datasektionen.se/api/legacy/sendmail
ENV
        destination = "local/.env"
        env         = true
      }

      resources {
        memory = 1024
        cpu    = 200
      }
    }
  }
}

variable "image_tag" {
  type = string
  default = "ghcr.io/datasektionen/ddagen:preview"
}
