import {
  Box,
  Card,
  Button,
  Text,
  Heading,
  Flex,
  Wrap,
  WrapItem,
  Avatar,
  Accordion,
  Timeline,
  Image,
  SimpleGrid,
  defineStyle,
  Icon,
  Separator,
  ActionBar,
  Link,
  Badge,
} from "@chakra-ui/react";
import { useColorMode, useColorModeValue } from "./components/ui/color-mode";
import { experienceData } from "./data/experienceData";
import { skillsData, skillIcons } from "./data/skillsData";
import { projectsData } from "./data/projectsData";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import picture from "./assets/profilepic.jpg";
import qc from "./assets/qc.png";

function App() {
  const { colorMode, toggleColorMode } = useColorMode();
  const pageOutline = useColorModeValue("black", "gray.700");
  const hoverBg = useColorModeValue("gray.300", "gray.700");
  const buttonBorderColor = useColorModeValue("gray.400", "gray.600");

  const ringCss = defineStyle({
    outlineWidth: "2px",
    outlineColor: "colorPalette.500",
    outlineOffset: "2px",
    outlineStyle: "solid",
  });

  return (
    <>
      <Box>
        {/* Introduction */}
        <Flex
          direction="column"
          minH="40vh"
          align="center"
          justify="center"
          gap={4}
        >
          <Avatar.Root size="2xl" boxSize="150px" css={ringCss}>
            <Avatar.Image src={picture} />
          </Avatar.Root>
          <Box textAlign="center">
            <Heading size="3xl"> Luis Lema</Heading>
            <Text fontSize="4xl">Software Engineer</Text>
            <ActionBar.Root open={true}>
              <ActionBar.Positioner zIndex="banner">
                <ActionBar.Content borderColor={pageOutline} borderWidth="1px">
                  <Link
                    href="https://www.linkedin.com/in/luis-lema-a60b91322/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      borderColor={buttonBorderColor}
                      _hover={{ bg: hoverBg }}
                    >
                      <Icon as={FaLinkedin} />
                    </Button>
                  </Link>
                  <ActionBar.Separator
                    borderWidth="1px"
                    borderColor={pageOutline}
                  />
                  <Link
                    href="https://github.com/LuisL901"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      borderColor={buttonBorderColor}
                      _hover={{ bg: hoverBg }}
                    >
                      <Icon as={FaGithub} />
                    </Button>
                  </Link>
                  <ActionBar.Separator
                    borderWidth="1px"
                    borderColor={pageOutline}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleColorMode}
                    borderColor={buttonBorderColor}
                    _hover={{ bg: hoverBg }}
                  >
                    {colorMode == "light" ? (
                      <Icon as={MdOutlineDarkMode} />
                    ) : (
                      <Icon as={MdOutlineLightMode} />
                    )}
                  </Button>
                </ActionBar.Content>
              </ActionBar.Positioner>
            </ActionBar.Root>
          </Box>
        </Flex>

        {/* About Me */}
        <Box textAlign="center" maxW="800px" mx="auto">
          <Heading
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            pb={2}
            borderBottom="2px solid"
            mb={6}
          >
            About Me
          </Heading>
          <Text>
            Hi, I'm Luis Lema — a computer science student at Queens College
            with a strong interest in web development and cybersecurity. Based
            in New York, I enjoy solving problems and building responsive
            full-stack applications. I've gained hands-on experience through
            internships and volunteer work using technologies like React,
            TypeScript, Node.js, and Express.js.
          </Text>
        </Box>

        {/* Education */}
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          p={4}
          mb="20px"
        >
          <Heading
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            pb={2}
            borderBottom="2px solid"
            mb={6}
          >
            Education
          </Heading>

          <Flex
            justify="flex-start"
            align="center"
            p={4}
            borderWidth="1px"
            borderRadius="md"
            boxShadow="sm"
            maxW="800px"
            width="100%"
            borderColor={pageOutline}
          >
            {/* Left side: avatar and college info */}
            <Flex align="center" gap={4} flex="1">
              <Avatar.Root boxSize="60px">
                <Avatar.Image src={qc} />
              </Avatar.Root>
              <Box>
                <Heading fontSize="xl">CUNY Queens College</Heading>
                <Text fontSize="md" color="gray.600" whiteSpace="nowrap">
                  Bachelor of Arts in Computer Science, Minor in Mathematics
                </Text>
              </Box>
            </Flex>

            {/* Right side: expected graduation */}
            <Text fontSize="sm" color="gray.500" whiteSpace="nowrap">
              Expected Graduation: May 2027
            </Text>
          </Flex>
        </Box>
      </Box>

      {/* Experience */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        width="100%"
      >
        <Box width="700px">
          <Heading
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            borderBottom="2px solid"
            mb={6}
          >
            Experience
          </Heading>
          <Timeline.Root ml="20px" size="xl">
            <Accordion.Root collapsible>
              {experienceData.map((exp, index) => {
                return (
                  <Timeline.Item>
                    <Timeline.Connector mt="20px">
                      <Timeline.Separator borderColor={pageOutline} mt="50px" />
                      <Timeline.Indicator>
                        <Avatar.Root size="lg" css={ringCss}>
                          <Avatar.Image src={exp.icon} />
                        </Avatar.Root>
                      </Timeline.Indicator>
                    </Timeline.Connector>
                    <Timeline.Content maxW={{ base: "100%", md: "800px" }}>
                      <Accordion.Item
                        key={index}
                        value={exp.title}
                        borderColor={pageOutline}
                      >
                        <h2>
                          <Accordion.ItemTrigger
                            _hover={{ bg: hoverBg }} // Add a hover effect
                            p={4} // Add padding
                            borderRadius="md" // Give it a slight border radius
                          >
                            <Box>
                              <Flex align="center" gap={4}>
                                <Heading fontSize="lg">{exp.title}</Heading>
                                <Text fontSize="sm" color="gray.500">
                                  {exp.role} — {exp.date}
                                </Text>
                              </Flex>
                            </Box>
                            <Accordion.ItemIndicator />
                          </Accordion.ItemTrigger>
                        </h2>
                        <Accordion.ItemContent pb={4}>
                          <Image src={exp.image} />
                          {exp.description.map((line, i) => (
                            <Text key={i} mb={2}>
                              • {line}
                            </Text>
                          ))}
                        </Accordion.ItemContent>
                      </Accordion.Item>
                    </Timeline.Content>
                  </Timeline.Item>
                );
              })}
            </Accordion.Root>
          </Timeline.Root>
        </Box>
      </Box>

      {/* Skills */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        width="100%"
      >
        <Box maxW="700px" width="100%">
          <Heading
            fontSize={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            pb={2}
            borderBottom="2px solid"
            mb={6}
          >
            Skills
          </Heading>
          <Box>
            {skillsData.map((catagory, index) => (
              <Box key={index} mb={6}>
                <Heading fontSize="xl" mb={4} fontWeight="bold">
                  {catagory.title}
                </Heading>
                <Wrap justifyContent={{ base: "center", md: "left" }}>
                  {catagory.items.map((skillName, itemIndex) => {
                    const SkillIcon = skillIcons[skillName];
                    return (
                      <WrapItem key={itemIndex}>
                        <Card.Root
                          w={{ base: "110px", md: "120px" }}
                          h={{ base: "50px", md: "60px" }}
                          borderWidth="1px"
                          borderRadius="md"
                          overflow="hidden"
                          transition="all 0.2s ease-in-out"
                          borderColor={pageOutline}
                          _hover={{
                            bg: hoverBg,
                            boxShadow: "lg",
                            transform: "scale(1.05)",
                          }}
                        >
                          <Flex
                            direction="column"
                            alignItems="center"
                            justifyContent="center"
                            p={2}
                            textAlign="center"
                            h="100%"
                            w="100%"
                          >
                            {SkillIcon && (
                              <Icon
                                as={SkillIcon}
                                boxSize={{ base: "20px", md: "25px" }}
                                mb={1}
                                color="blue.500"
                              />
                            )}
                            <Text
                              fontSize={{ base: "xs", md: "sm" }}
                              fontWeight="medium"
                            >
                              {skillName}
                            </Text>
                          </Flex>
                        </Card.Root>
                      </WrapItem>
                    );
                  })}
                </Wrap>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Projects */}
      <Box ml="20px">
        <Heading
          fontSize={{ base: "2xl", md: "3xl" }}
          fontWeight="bold"
          pb={2}
          borderBottom="2px solid"
          mb={6}
        >
          Projects
        </Heading>
        <SimpleGrid columns={3} gap="20px">
          {projectsData.map((proj, index) => {
            return (
              <Card.Root key={index} m="10px" borderColor={pageOutline}>
                <Card.Body>
                  <Box
                    borderRadius="lg"
                    overflow="hidden"
                    boxShadow="lg"
                    transition="transform 0.3s ease, box-shadow 0.3s ease"
                  >
                    <Image
                      src={proj.image} // or a URL to your screenshot
                      alt="Website Preview"
                      objectFit="cover"
                      width="100%"
                      height="auto"
                    />
                  </Box>
                  <Card.Title fontSize="2xl" my={4}>
                    {proj.title}
                  </Card.Title>
                  <Card.Description>{proj.description}</Card.Description>
                </Card.Body>
                <Card.Footer justifyContent="space-between">
                  <Flex wrap="wrap" gap={2}>
                    <Text>Tech Stack: </Text>

                    {proj.techStack.map((tech) => {
                      return (
                        <Badge
                          key={index}
                          colorScheme="blue"
                          variant="solid"
                          px={2}
                          py={1}
                          fontSize="xs"
                        >
                          {tech}
                        </Badge>
                      );
                    })}
                  </Flex>
                  <Flex gap={2}>
                    <Button
                      variant="outline"
                      borderColor={pageOutline}
                      onClick={() => {
                        window.open(proj.github, "_blank");
                      }}
                    >
                      Code
                    </Button>
                    <Button
                      onClick={() => {
                        window.open(proj.website, "_blank");
                      }}
                    >
                      Website
                    </Button>
                  </Flex>
                </Card.Footer>
              </Card.Root>
            );
          })}
        </SimpleGrid>
      </Box>

      {/* Footer */}
      <Separator borderColor={pageOutline} />
      <Box as="footer" py={4} textAlign="center" mb="70px">
        <Text fontSize="sm">
          © {new Date().getFullYear()} Luis Lema. All Rights Reserved.
        </Text>
      </Box>
    </>
  );
}

export default App;
