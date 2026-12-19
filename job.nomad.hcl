job "ddagen" {
  type = "service"
  namespace = "ddagen"

  group "ddagen" {
    network {
      port "http" { }
    }

    service {
      name     = "ddagen"
      port     = "http"
      provider = "nomad"
      tags = [
        "traefik.enable=true",
        "traefik.http.routers.ddagen.rule=Host(`ddagen.se`)||Host(`www.ddagen.se`)||Host(`d-dagen.se`)||Host(`www.d-dagen.se`)",
        "traefik.http.routers.ddagen.tls.certresolver=default",
      ]
    }

    task "ddagen" {
      driver = "docker"

      config {
        image = var.image_tag
        ports = ["http"]
      }

      template {
        data        = <<ENV
PORT={{ env "NOMAD_PORT_http" }}
{{ with nomadVar "nomad/jobs/ddagen" }}
DATABASE_URL=postgres://ddagen:{{ .db_password }}@postgres.dsekt.internal:5432/ddagen
LOGIN_API_KEY={{ .login_api_key }}
SPAM_API_KEY={{ .spam_api_key }}
JWT_SECRET={{ .jwt_secret }}
OIDC_SECRET={{ .oidc_secret }}
OIDC_ID={{ .oidc_id }}
{{ end }}
NODE_ENV=production
PLS_URL=http://pls.nomad.dsekt.internal
SPAM_URL=https://spam.datasektionen.se/api/legacy/sendmail
APP_URL=https://ddagen.se
OIDC_PROVIDER=https://sso.datasektionen.se/op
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
  default = "ghcr.io/datasektionen/ddagen:latest"
}
