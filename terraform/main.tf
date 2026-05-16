provider "aws" {
  region = "us-east-1"
}

# EKS Cluster for distributed AST processing
module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 19.0"

  cluster_name    = "axiom-evolve-cluster"
  cluster_version = "1.27"

  vpc_id                   = module.vpc.vpc_id
  subnet_ids               = module.vpc.private_subnets
  control_plane_subnet_ids = module.vpc.intra_subnets

  eks_managed_node_groups = {
    ast_workers = {
      min_size     = 3
      max_size     = 50
      desired_size = 3
      instance_types = ["c6i.4xlarge"] # High compute for AST processing
      capacity_type  = "SPOT"
    }
    web_services = {
      min_size     = 2
      max_size     = 5
      desired_size = 2
      instance_types = ["m6i.xlarge"]
      capacity_type  = "ON_DEMAND"
    }
  }
}

# Managed Kafka (MSK) for ingestion queues
resource "aws_msk_cluster" "axiom_queue" {
  cluster_name           = "axiom-ingestion-queue"
  kafka_version          = "3.2.0"
  number_of_broker_nodes = 3

  broker_node_group_info {
    instance_type = "kafka.m5.large"
    client_subnets = module.vpc.private_subnets
    security_groups = [aws_security_group.msk_sg.id]
  }
}
