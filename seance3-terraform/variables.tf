variable "container_name" {
  description = "Nom du conteneur"
  type        = string
  default     = "mon_serveur_web"
}

variable "container_port" {
  description = "Port externe du conteneur"
  type        = number
  default     = 8080
}
