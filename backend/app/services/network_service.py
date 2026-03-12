from collections import defaultdict, deque

class RailwayNetwork:

    def __init__(self):
        self.graph = defaultdict(list)

    def add_route(self, station_a, station_b):
        self.graph[station_a].append(station_b)
        self.graph[station_b].append(station_a)

    def get_route(self, source, destination):

        visited = set()
        queue = deque([(source, [source])])

        while queue:

            node, path = queue.popleft()

            if node == destination:
                return path

            if node not in visited:

                visited.add(node)

                for neighbor in self.graph[node]:
                    queue.append((neighbor, path + [neighbor]))

        return None


network = RailwayNetwork()

network.add_route("Delhi", "Kanpur")
network.add_route("Kanpur", "Lucknow")
network.add_route("Lucknow", "Varanasi")
network.add_route("Delhi", "Jaipur")
network.add_route("Jaipur", "Mumbai")
network.add_route("Varanasi", "Kolkata")
