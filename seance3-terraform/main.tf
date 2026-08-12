# Configuration du provider Terraform
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0.2"
    }
  }
}

# Configuration du provider Docker pour Windows
provider "docker" {
  host = "npipe:////./pipe/docker_engine"
}

# Ressource : Image Docker Nginx
resource "docker_image" "nginx" {
  name         = "nginx:latest"
  keep_locally = false
}

# Ressource : Conteneur Nginx
resource "docker_container" "web" {
  image = docker_image.nginx.name
  name  = var.container_name
  
  ports {
    internal = 80
    external = var.container_port
  }
}
# Deuxième conteneur
resource "docker_container" "web2" {
  image = docker_image.nginx.name
  name  = "mon_serveur_web_2"
  
  ports {
    internal = 80
    external = 8081
  }
}